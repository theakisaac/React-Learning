import TypingText from  "../Component/TypingText";
import Button from "../Component/Button";

function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl grid-cols-1 animated-gradient bg-[radial-gradient(ellipse_at_20%_30%,_#164b6b_0%,_#061522_65%)] px-6 py-20 md:py-28 items-center gap-12 px-6 py-15 md:grid-cols-2 md:py-15"
    >
      {/* Left: Introduction */}
      <div>
        {/* <p className="mb-4 text-xs font-medium tracking-widest text-primary uppercase">
          Software Developer & Creative Designer
        </p> */}

        <h1 className="mb-1 font-display text-base font-bold leading-tight md:text-2xl">
          Hello, I'm <span className="font-sans text-primary">Isaac Akerele</span>.
        </h1>

         <TypingText />
         
       <h2 className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-3xl font-semibold text-transparent md:text-4xl">
          A developer who judges a book by its cover...
        </h2>
        <p className="mb-5 text-sm max-w-xl leading-relaxed text-text font-bold italic font-display md:text-md">
          Because if the cover does not impress you, what else can?
        </p>

        <p className="mb-6 text-sm max-w-xl leading-relaxed text-muted">
          A self-taught Software Developer, with a background in Creative Design and Digital Marketing. I make
          functional, intuitive and visually engaging digital products that create a balance between user needs and business goals.
        </p>
       

        {/* Action Buttons */}
        

<div className="flex flex-wrap gap-4">
  <Button href="#projects">
    View My Work
  </Button>

  <Button href="#contact" variant="secondary">
    Contact Me
  </Button>
</div>


      </div>

      {/* Right: Profile Photograph */}
      <div className="flex justify-center md:justify-end">
        <img
          src="./IMG_3833.jpeg"
          alt="Isaac Akerele"
          className="aspect-square w-full max-w-md rounded-2xl border border-muted/20 object-cover"
        />
      </div>
    </section>
  );
}

export default Hero;
