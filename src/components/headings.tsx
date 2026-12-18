interface HeadingsProps {
  title: string;
  description?: string;
  isSubHeading?: boolean;
}

export const Headings = ({
  title,
  description,
  isSubHeading = false,
}: HeadingsProps) => {
  return (
    <div>
      <h2
        className={
          isSubHeading
            ? "text-lg font-sans font-semibold text-gray-800 md:text-xl"
            : "text-2xl font-sans font-semibold text-gray-800 md:text-3xl"
        }
      >
        {title}
      </h2>

      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}; 