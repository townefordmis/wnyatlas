import Link from "next/link";
import {archiveGroups} from "@/lib/archive-groups";

export function GroupSwitcher({current}:{current:string}) {
  return <details className="group-switcher">
    <summary>Switch group</summary>
    <nav aria-label="All twelve groups">
      {archiveGroups.map(group=><Link key={group.id} href={`/groups/${group.id}`} aria-current={group.id===current?"page":undefined}>{group.title}<span aria-hidden="true">{group.id===current?"✓":"→"}</span></Link>)}
    </nav>
  </details>;
}
