import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPost({ onAdd }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", author: "", body: "" });
  const [errors, setErrors] = useState({});

  const validate = (v) => {
    const e = {};
    if (v.title.trim().length < 5)
      e.title = "Title must be at least 5 characters.";
    if (!v.author.trim()) e.author = "Author is required.";
    if (v.body.trim().length < 20) e.body = "Write at least 20 characters.";
    return e;
  };

  const live = validate(form);
  const state = (n) =>
    errors[n]
      ? "field invalid"
      : form[n].trim() && !live[n]
        ? "field valid"
        : "field";
  const hint = (n, ok) =>
    errors[n] ? (
      <span className="hint error" id={`${n}-hint`}>
        {errors[n]}
      </span>
    ) : state(n) === "field valid" ? (
      <span className="hint ok">✓ {ok}</span>
    ) : null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onAdd({
      id: Date.now(),
      title: form.title.trim(),
      author: form.author.trim(),
      body: form.body.trim(),
    });
    navigate("/");
  };

  return (
    <>
      <header className="hero small">
        <p className="eyebrow">THE WRITING DESK / NEW ENTRY</p>
        <h1>Write a post</h1>
        <p className="tagline">
          Share what you're learning with the CSEC Dev Bootcamp community.{" "}
        </p>
      </header>

      <form className="panel" onSubmit={handleSubmit} noValidate>
        <div className="panel-head">
          <h2>Post details</h2>
          <span className="eyebrow">ALL FIELDS REQUIRED</span>
        </div>

        <div className={state("title")}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            placeholder="e.g. What I learned about routing"
            value={form.title}
            onChange={handleChange}
            aria-invalid={!!errors.title}
            aria-describedby="title-hint"
          />
          {hint("title", "Title looks good.")}
        </div>

        <div className={state("author")}>
          <label htmlFor="author">Author</label>
          <input
            id="author"
            name="author"
            placeholder="Your name"
            value={form.author}
            onChange={handleChange}
            aria-invalid={!!errors.author}
            aria-describedby="author-hint"
          />
          {hint("author", "Author name looks good.")}
        </div>

        <div className={state("body")}>
          <label htmlFor="body">Content</label>
          <textarea
            id="body"
            name="body"
            rows="6"
            maxLength={5000}
            placeholder="Today I learned that..."
            value={form.body}
            onChange={handleChange}
            aria-invalid={!!errors.body}
            aria-describedby="body-hint"
          />
          <span className="counter">{form.body.length} / 5,000</span>
          {hint("body", "Content looks good.")}
        </div>

        <button className="btn" type="submit">
          Publish post →
        </button>
      </form>
    </>
  );
}

export default NewPost;
