import { starFields } from "@/data/tech-star";
import type { RecruitDirectionKey } from "@/data/team-directions";
import styles from "@/app/tech/tech.module.css";

export default function TechStarMap({ group }: { group: RecruitDirectionKey }) {
  const field = starFields.find(item => item.id === group)!;
  return (
    <div key={group} className={styles.tree}>
      {field.tree.map((node, index) => (
        <details key={node.id} open={index === 0}>
          <summary><span>0{index + 1}</span>{node.label}</summary>
          {node.desc && <p>{node.desc}</p>}
          {node.items && <p>{node.items.join(" · ")}</p>}
          <dl>
            {node.children?.map(child => (
              <div key={child.id}>
                <dt>{child.label}</dt>
                <dd>{child.items?.join(" · ")}{child.desc && <p>{child.desc}</p>}</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </div>
  );
}
