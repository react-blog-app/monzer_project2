import { useContext } from "react";
import { AuthContext } from "../AuthContext";

export default function CommentBox() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <p>You must be logged in to leave a comment.</p>;
  }

  return (
    <div>
      <textarea placeholder="Write a comment..." />
      <button>Submit</button>
    </div>
  );
}
