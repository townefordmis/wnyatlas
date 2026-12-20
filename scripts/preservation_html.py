"""Initial-HTML inventory. Standard library only; no network or source mutation."""
import json, re, sys, hashlib
from html import unescape
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, parse_qs, unquote

class Node:
    def __init__(self, tag='', attrs=None, parent=None, raw=''):
        self.tag, self.attrs, self.parent, self.raw = tag, dict(attrs or []), parent, raw
        self.children=[]
    def text(self):
        if self.tag in ('script','style'): return ''
        return ''.join(c if isinstance(c,str) else c.text() for c in self.children)
    def normalized(self): return re.sub(r'\s+',' ',unescape(self.text())).strip()
    def ancestors(self):
        p=self
        while p:
            yield p
            p=p.parent

class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.root=Node('document'); self.stack=[self.root]; self.nodes=[]
    def handle_starttag(self, tag, attrs):
        n=Node(tag,attrs,self.stack[-1],self.get_starttag_text());self.stack[-1].children.append(n);self.nodes.append(n)
        if tag not in ('area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'):self.stack.append(n)
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
        if self.stack[-1].tag==tag:self.stack.pop()
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,0,-1):
            if self.stack[i].tag==tag:self.stack=self.stack[:i];break
    def handle_data(self,data):self.stack[-1].children.append(data)
    def handle_entityref(self,name):self.handle_data('&'+name+';')
    def handle_charref(self,name):self.handle_data('&#'+name+';')

def digest(value):return hashlib.sha256(value.encode('utf8')).hexdigest()
def inventory(item):
    p=Parser();p.feed(item['html']);nodes=p.nodes
    def scope(n):
        ancestors=list(n.ancestors())
        if any(a.tag=='footer' or 'atlas-footer' in a.attrs.get('class','') for a in ancestors):return 'footer'
        if any(a.tag=='nav' or a.attrs.get('role')=='navigation' for a in ancestors):return 'navigation'
        if any('page-reading-tools' in a.attrs.get('class','') or 'discovery-header' in a.attrs.get('class','') for a in ancestors):return 'navigation'
        if any('atlas-fact' in a.attrs.get('class','').split() for a in ancestors):return 'daily-discovery'
        if any('share-control' in a.attrs.get('class','') for a in ancestors):return 'sharing'
        if any(a.tag=='main' for a in ancestors):return 'content'
        return 'shell'
    def section(n):return next((a.attrs['id'] for a in n.ancestors() if a.attrs.get('id') and not re.match(r'^_R_.+_$',a.attrs['id'])),'')
    def links(n):
        result=[]
        def walk(a):
            if a.tag in ('a','area') and 'href' in a.attrs:result.append(a.attrs['href'])
            for c in a.children:
                if isinstance(c,Node):walk(c)
        walk(n);return result
    ids=[n.attrs['id'] for n in nodes if n.attrs.get('id')]
    named=[n.attrs['name'] for n in nodes if n.tag=='a' and n.attrs.get('name')]
    graph=[]
    for n in nodes:
        if n.tag not in ('a','area') or 'href' not in n.attrs:continue
        href=n.attrs['href'];origin=section(n)
        raw=re.search(r'\bhref\s*=\s*[\'"]([^\'"]*)',n.raw,re.I)
        graph.append(dict(rawHref=raw.group(1) if raw else href,href=href,resolved=urljoin('https://www.wnyatlas.com'+item['url'],href),label=n.normalized(),section=origin,scope=scope(n)))
    blocks=[]
    for n in nodes:
        if n.tag not in ('p','li','td','th','figcaption','h1','h2','h3','h4','blockquote'):continue
        text=n.normalized()
        if not text:continue
        blocks.append(dict(tag=n.tag,text=text,rawText=n.text(),hash=digest(text),section=section(n),scope=scope(n),links=links(n)))
    tables=[]
    for n in nodes:
        if n.tag=='table':tables.append(dict(section=section(n),text=n.normalized(),hash=digest(n.normalized()),links=links(n),scope=scope(n)))
    images=[]
    for n in nodes:
        if n.tag!='img':continue
        src=n.attrs.get('src','');original=src
        if urlsplit(src).path=='/_next/image':original=parse_qs(urlsplit(src).query).get('url',[src])[0]
        figure=next((a for a in n.ancestors() if a.tag=='figure'),None)
        images.append(dict(src=src,original=original,srcset=n.attrs.get('srcset',''),alt=n.attrs.get('alt',''),caption=figure.normalized() if figure else '',section=section(n)))
    title=next((n.normalized() for n in nodes if n.tag=='title'),'')
    canonical=next((n.attrs.get('href','') for n in nodes if n.tag=='link' and n.attrs.get('rel')=='canonical'),'')
    robots=next((n.attrs.get('content','') for n in nodes if n.tag=='meta' and n.attrs.get('name')=='robots'),'')
    headings=[dict(id=n.attrs.get('id',''),section=section(n),tag=n.tag,text=n.normalized()) for n in nodes if n.tag in ('h1','h2','h3','h4')]
    return dict(url=item['url'],status=item['status'],finalUrl=item['finalUrl'],contentType=item['contentType'],bytes=len(item['html'].encode('utf8')),htmlHash=digest(item['html']),title=title,canonical=canonical,robots=robots,ids=ids,namedAnchors=named,duplicateIds=sorted(set(i for i in ids if ids.count(i)>1)),headings=headings,blocks=blocks,tables=tables,links=graph,images=images)

if __name__=='__main__':
    source=json.load(open(sys.argv[1],encoding='utf-8-sig'))
    result=[inventory(item) for item in source]
    with open(sys.argv[2],'w',encoding='utf8') as f:json.dump(result,f,ensure_ascii=False,indent=2)
