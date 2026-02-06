type Props = {
  className?: string;
};

export default function ArrowIcon({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 39 34"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 14.4218L0 19.223L29.0284 19.223L17.9304 30.321L21.2543 33.6079L38.0398 16.8224L21.2543 -4.57764e-05L17.9304 3.36075L29.0284 14.4218L0 14.4218Z"
        fill="currentColor"
      />
    </svg>
  );
}
