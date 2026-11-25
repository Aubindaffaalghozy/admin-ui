import { useState } from 'react'
import PropTypes from "prop-types";

function PostCard({ title, body, isDarkMode }) {
    const [isClicked, setIsClicked] = useState(false);

    const handleKeyDown = (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsClicked(true);
        }
    };

    return (
        <article className={`cursor-pointer rounded-lg p-5 shadow-md transition-colors focus-visible:outline focus-visible:outline-2 
            ${isDarkMode
                ? isClicked ? "bg-blue-900 text-white focus-visible:outline-blue-300" : "bg-gray-800 text-white focus-visible:outline-blue-300"
                : isClicked ? "bg-blue-100 text-gray-900 focus-visible:outline-blue-600" : "bg-white text-gray-900 focus-visible:outline-blue-600"
            }`}
            onClick={() => setIsClicked(true)}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-pressed={isClicked}>

            <h2 className="mb-3 text-base font-semibold">{title}</h2>
            <p className={`text-sm leading-6 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                {body}
            </p>
        </article>
    );
}

PostCard.propTypes = {
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    isDarkMode: PropTypes.bool.isRequired,
};

export default PostCard;