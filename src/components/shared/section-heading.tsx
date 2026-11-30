// "Work Experience" -> "Work " + accent "Experience"
export default function SectionHeading({
  title,
  description,
  // className,
}: {
  title: string;
  description?: string;
  // className?: string;
}) {
  const words = title.trim().split(" ");
  const last = words.pop();

  return (
    <div className="mb-10 md:mb-16 text-center">
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl ">
        {words.length > 0 && `${words.join(" ")} `}
        <span className="text-accent ">{last}</span>
      </h2>
      {/* <div>
        {description && <p className="mt-3 max-w-2xl text-center">{description}</p>}
      </div> */}
      {/* <p>
        {description && <p className="mt-3 max-w-2xl text-muted text-center">{description}</p>}
      </p> */}
      {description && <p className="mt-3 max-w-2xl mx-auto">{description}</p>}
    </div>
  );
}
