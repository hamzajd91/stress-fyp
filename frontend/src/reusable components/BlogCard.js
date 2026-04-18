
export default function CarBlogCard({
  title = "Title",
  description = ".",
  buttonText = "Read More",
  onButtonClick,
}) {
  return (
    <div className="blog-card">
      <div className="blog-card-header" />

      <div className="blog-card-body">
        <h5 className="blog-card-title">{title}</h5>
        <p className="blog-card-text">{description}</p>
      </div>

      <div className="blog-card-footer">
        <button className="blog-card-button" onClick={onButtonClick}>
          {buttonText}
        </button>
      </div>

      <style>
        {`
        .blog-card {
  width: 270px;
  background-color: var(--color-bg-card);
  border-radius: var(--radius-card);
  border: 1px solid var(--color-border-soft);
  box-shadow: var(--shadow-soft);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.blog-card-header {
  height: 160px;
  margin: 0 16px;
  margin-top: -24px;
  border-radius: var(--radius-card);
  background: linear-gradient(
    to right,
    var(--color-primary),
    var(--color-primary)
  );
  box-shadow: var(--shadow-medium);
}

/* Content */
.blog-card-body {
    padding-inline: 20px;
}

.blog-card-title {
  margin-bottom: 8px;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text-main);
}

.blog-card-text {
  font-size: 1rem;
  font-weight: 400;
  color: var(--color-text-muted);
  line-height: 1.6;
}

/* Footer */
.blog-card-footer {
  padding: 10px 24px 14px;
}

.blog-card-button {
  padding: 12px 14px;
  border-radius: 8px;
  border: none;
  background-color: var(--color-primary);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: var(--shadow-soft);
  transition: all 0.2s ease;
}

.blog-card-button:hover {
  opacity: 0.9;
  box-shadow: var(--shadow-medium);
}

.blog-card-button:active {
  transform: scale(0.97);
}

.blog-card-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
        `}
      </style>
    </div>
  );
}
