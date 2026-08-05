interface ErrorStateProps {
  message: string;
  title?: string;
}

export function ErrorState({ message, title = "Something went wrong" }: ErrorStateProps) {
  return (
    <section className="feedback-state feedback-state--error" role="alert">
      <span className="feedback-state__icon" aria-hidden="true">
        !
      </span>
      <div>
        <h1>{title}</h1>
        <p>{message}</p>
      </div>
    </section>
  );
}
