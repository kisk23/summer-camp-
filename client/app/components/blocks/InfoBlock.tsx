import { StrapiImage } from "../strapiImage";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

import type { InfoBlockProps } from "@/types";

export function InfoBlock({
  theme,
  reversed,
  image,
  headline,
  content,
  cta,
}: Readonly<InfoBlockProps>) {
    console.log("ctas is lorem30"+JSON.stringify(cta));
  return (
    <section className={`info info--${theme} ${reversed && "info--reversed"}`}>
      <StrapiImage
        src={image.url}
        alt={image.alternativeText || "No alternative text provided"}
        height={500}
        width={500
            
        }


        className="info__image"
      />
      <div className="info__text">

        <h2 className={`info__headline info__headline--${theme}`}>
          {headline} 
        </h2>
        <div className="copy">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
        {cta && cta.length > 0 && (
          <Link href={cta[0].href} target={cta[0].isExternal ? "_blank" : "_self"}>
            <button className={`btn btn--medium btn--${theme}`}>
              {cta[0].text}
            </button>
          </Link>
        )}
      </div>
    </section>
  );
}
