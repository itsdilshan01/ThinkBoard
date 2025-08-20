import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDate } from "../lib/utils";

const NoteCard = ({ note, onDelete }) => {
  return (
    <div className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-[#00FF9D]">
      <div className="card-body">
        <h3 className="card-title text-base-content">{note.title}</h3>
        <p className="text-base-content/70 line-clamp-3">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-base-content/60">
            {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-2">
            <Link to={`/note/${note._id}`}>
              <PenSquareIcon size={20} className="text-blue-500 cursor-pointer" />
            </Link>
            <button
              className="btn btn-ghost btn-xs text-error"
              onClick={(e) => {
                e.preventDefault(); // Prevent triggering the Link
                if (onDelete) onDelete(note._id);
              }}
              aria-label="Delete note"
            >
              <Trash2Icon size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
