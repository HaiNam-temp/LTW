export default function Comment({ comment, setComment }) {
  const handleChange = (e) => {
    setComment(e.target.value);
  }
  return (
    <div>
        <input placeholder="Enter your comment..." 
        value={comment}
        onChange={handleChange}
        />
    </div>
  );
}