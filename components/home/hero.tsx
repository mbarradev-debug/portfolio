import { AppLink } from "@/components/app-link";
import { DistantRidges } from "@/components/home/distant-ridges";
import { DollarRidge } from "@/components/home/dollar-ridge";
import { getContent } from "@/content";
import { getHeroData } from "@/lib/pulso-api";
import { ridgeHeights, ridgePath } from "@/lib/ridge";

export async function Hero() {
  const { site, home } = await getContent();
  const { hero, ridge } = home;
  const { year, dollar, uf, live } = await getHeroData();
  const heights = ridgeHeights(dollar.map(([, value]) => value));

  return (
    <div className="hero">
      <div className="wide intro">
        <h1>
          <span>
            Miguel Barra<span className="visually-hidden">, </span>
          </span>
          <span className="role">{hero.role}</span>
        </h1>
        <p className="lead">{hero.lead}</p>
        <div className="actions">
          <AppLink className="button" href={hero.projects.href}>
            {hero.projects.label}
          </AppLink>
          <AppLink href={hero.cv.href}>{hero.cv.label}</AppLink>
        </div>
      </div>
      <DollarRidge
        // A new day in the data restarts the ridge at its last value.
        key={dollar[dollar.length - 1][0]}
        locale={site.lang}
        year={year}
        days={dollar}
        heights={heights.map((height) => Number((height * 100).toFixed(1)))}
        path={ridgePath(heights)}
        uf={uf}
        live={live}
        copy={ridge}
      >
        <DistantRidges />
      </DollarRidge>
    </div>
  );
}
