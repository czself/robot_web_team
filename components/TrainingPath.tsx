import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { trainingTracks } from "@/data/tech-star";
import { applyLink, teamGroups } from "@/data/members";
import { RECRUIT_GROUP_LABELS, type RecruitDirectionKey } from "@/data/team-directions";
import styles from "@/app/tech/tech.module.css";

export default function TrainingPath({ group }: { group: RecruitDirectionKey }) {
  const track = trainingTracks.find(item => item.id === group)!;
  const other = teamGroups.find(item => item.id !== group)!;
  return (
    <section id="training" className={`site-section ${styles.training}`}>
      <div className="site-width">
        <div className="site-section-head">
          <div>
            <p className="site-kicker">Training</p>
            <h2 className="site-title">{track.name}</h2>
            <p className="site-copy">{track.description}</p>
          </div>
          <Link className="site-link" prefetch={false} href={`/tech?group=${other.id}#training`}>
            切换至{other.name} <ArrowUpRight size={16} />
          </Link>
        </div>
        <ol className={styles.stages}>
          {track.stages.map((stage, i) => (
            <li key={stage.level} className={styles.stageCard}>
              <span className={styles.stageBadge}>0{i + 1} · {stage.period}</span>
              <h3>{stage.title}</h3>
              <ul>
                {stage.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <Link href={applyLink(group)} prefetch={false} className="site-action">
          报名{RECRUIT_GROUP_LABELS[group]} <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
