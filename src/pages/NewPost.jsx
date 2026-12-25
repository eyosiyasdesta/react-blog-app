import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPost({ onAdd }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", author: "", body: "" });
  const [errors, setErrors] = useState({});

  const validate = (values) => {
    const e = {};
    if (values.title.trim().length < 5)
      e.title = "Title must be at least 5 characters.";
    if (!values.author.trim()) e.author = "Author is required.";
    if (values.body.trim().length < 20)
      e.body = "Content must be at least 20 characters.";
    return e;
  };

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
      <h1>Write a New Post</h1>
      <form className="post-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="field">
          <label htmlFor="author">Author</label>
          <input
            id="author"
            name="author"
            value={form.author}
            onChange={handleChange}
          />
          {errors.author && (
            <span className="field-error">{errors.author}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="body">Content</label>
          <textarea
            id="body"
            name="body"
            rows="6"
            value={form.body}
            onChange={handleChange}
          />
          {errors.body && <span className="field-error">{errors.body}</span>}
        </div>

        <button type="submit">Publish post</button>
      </form>
    </>
  );
}

export default NewPost;
