import Medallion from "@/components/Medallion";
import { services, workflows } from "../data/site";
export default function Visual({ s }) {
  const i = services.indexOf(s);
  return <Medallion index={i} pillar={s.pillar} workflow={workflows[i]} />;
}
