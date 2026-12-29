import { starFields } from "@/data/tech-star";
import type { RecruitDirectionKey } from "@/data/team-directions";
import styles from "@/app/tech/tech.module.css";

export default function TechStarMap({ group }: { group: RecruitDirectionKey }) {
  const field = starFields.find(item => item.id === group)!;
  return (
    <div key={group} className={styles.tree}>
      {field.tree.map((node, index) => (
        <details key={node.id} open={index === 0}>
          <summary>
            <span className={styles.nodeIndex}>0{index + 1}</span>
            <span className={styles.nodeTitle}>{node.label}</span>
            <span className={styles.toggleIcon} aria-hidden="true" />
          </summary>
          <div className={styles.body}>
            {node.desc && <p className={styles.nodeDesc}>{node.desc}</p>}
            {node.items && (
              <ul className={styles.chips}>
                {node.items.map(item => <li key={item} className="site-pill">{item}</li>)}
              </ul>
            )}
            {node.children && (
              <dl className={styles.subList}>
                {node.children.map(child => (
                  <div key={child.id}>
                    <dt>{child.label}</dt>
                    <dd>
                      {child.desc && <p>{child.desc}</p>}
                      {child.items && (
                        <ul className={styles.chips}>
                          {child.items.map(item => <li key={item} className="site-pill">{item}</li>)}
                        </ul>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
