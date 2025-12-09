import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleLikeButton, onDeleteComment} = props
  const {id, name, comment, isLiked, initialClassName, date} = commentDetails

  const initial = name ? name[0].toUpperCase() : ''
  const likeBtnClassName = isLiked ? 'active-btn' : 'button'

  const commentedTime = formatDistanceToNow(date)

  const likeImgUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const onClickLike = () => {
    toggleLikeButton(id)
  }

  const onClickDelete = () => {
    onDeleteComment(id)
  }

  return (
    <li className="comment-item-container">
      <div className="comment-profile">
        <p className={` ${initialClassName} initial`}>{initial}</p>
        <h1 className="name">{name}</h1>
        <p className="commented-time">{commentedTime}</p>
      </div>
      <p className="description">{comment}</p>
      <div className="button-container">
        <div className="like-container">
          <button
            type="button"
            onClick={onClickLike}
            className={likeBtnClassName}
          >
            <img src={likeImgUrl} alt="like" className="like-img" />
            <p>Like</p>
          </button>
        </div>
        <button
          type="button"
          className="delete-button"
          onClick={onClickDelete}
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="delete-icon"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
