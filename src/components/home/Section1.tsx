import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Column from "@/components/core/Column";
import ConstrainedBox from "@/components/core/constrained-box";
import ResponsiveBox from "@/components/core/ResponsiveBox";
import Row from "@/components/core/Row";
import { FlipWords } from "@/components/common/FlipWords";
import socialLinks from "@/data/socialLinks";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

const HomeSection1 = ({ id }: Readonly<{ id: string }>) => {
  return (
    <ResponsiveBox
      classNames="dark:bg-[var(--bgColor)] bg-[var(--bgColor)] dark:bg-grid-white/[0.1] bg-grid-white/[0.1] min-h-screen items-center justify-center relative overflow-hidden rounded-md"
      id={id}
    >
      <ConstrainedBox classNames="px-4 py-10 pt-18 z-20 items-center justify-center">
        <Column classNames="w-full items-center justify-center">
          <div className="flex justify-center mb-6">
            <div className="w-60 h-60 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <Image
                src="/lavanya-profile.jpg"
                alt="Lavanya"
                width={160}
                height={160}
                className="object-cover object-[center_15%] w-full h-full"
              />
            </div>
          </div>
          <div className="inline-flex items-center flex-wrap justify-center text-center">
            <p className="text-xl/normal sm:text-3xl/normal md:text-5xl/normal lg:text-4xl/normal xl:text-6xl/normal dark:text-[var(--textColor)] text-[var(--textColor)] font-bold">
              Hi there, I am&nbsp;
            </p>
            <FlipWords
              words={["Lavanya", "Lavanya Chilakalapudi"]}
              className="text-xl/normal sm:text-3xl/normal md:text-5xl/normal lg:text-4xl/normal xl:text-6xl/normal dark:text-[var(--primaryColor)] text-[var(--primaryColor)] font-bold"
            />
          </div>

          <p className="mt-2 text-sm/normal md:text-base/normal dark:text-[var(--textColorLight)] text-[var(--textColorLight)] text-center italic ">
            Your Next Full Stack Problem Solver
          </p>
        </Column>

        <div className="mt-12 lg:mt-16 w-full flex flex-col items-center">
          <p className="text-base/6 font-medium">Follow me here</p>

          <Row classNames="mt-2 gap-2">
            {socialLinks.slice(0, 5).map((link, index) => {
              return (
                <Link
                  key={`social-link-${index}`}
                  href={link.url}
                  target="_blank"
                  className="app__outlined_btn !rounded-full !p-2 lg:!p-3 !aspect-square !border-[var(--textColor)]"
                  aria-label={`${link.name}`}
                >
                  <span className="text-base/6 text-[var(--whiteColor)]">
                    {typeof link.icon === "string" ? null : (
                      <FontAwesomeIcon icon={link.icon} />
                    )}
                  </span>
                </Link>
              );
            })}
          </Row>
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default HomeSection1;
