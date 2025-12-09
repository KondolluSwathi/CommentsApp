import {Component} from 'react'
import {v4} from 'uuid'

import CommentItem from '../CommentItem'
import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {nameInput: '', commentInput: '', commentsList: []}

  onDeleteComment = commentId => {
    const {commentsList} = this.state
    this.setState({
      commentsList: commentsList.filter(comment => comment.id !== commentId),
    })
  }

  toggleLikeButton = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(eachComment => {
        if (id === eachComment.id) {
          return {...eachComment, isLiked: !eachComment.isLiked}
        }
        return eachComment
      }),
    }))
  }

  getCommentsList = () => {
    const {commentsList} = this.state
    return commentsList.map(each => (
      <CommentItem
        key={each.id}
        commentDetails={each}
        toggleLikeButton={this.toggleLikeButton}
        onDeleteComment={this.onDeleteComment}
      />
    ))
  }

  onAddComment = event => {
    event.preventDefault()
    const {nameInput, commentInput} = this.state
    const initialBackgroundClassName = `${
      initialContainerBackgroundClassNames[
        Math.ceil(
          Math.random() * initialContainerBackgroundClassNames.length - 1,
        )
      ]
    }`
    const newComment = {
      id: v4(),
      name: nameInput,
      comment: commentInput,
      date: new Date(),
      isLiked: true,
      initialClassName: initialBackgroundClassName,
    }

    this.setState(prevState => ({
      commentsList: [...prevState.commentsList, newComment],
      nameInput: '',
      commentInput: '',
    }))
  }

  onChangeCommentInput = event => {
    this.setState({commentInput: event.target.value})
  }

  onChangeNameInput = event => {
    this.setState({nameInput: event.target.value})
  }

  render() {
    const {nameInput, commentInput, commentsList} = this.state

    return (
      <div className="app-container">
        <h1 className="main-heading">Comments</h1>
        <div className="comments-container">
          <form className="form-container" onSubmit={this.onAddComment}>
            <p className="paragraph">Say something about 4.0 Technologies</p>
            <input
              type="text"
              placeholder="Your Name"
              className="input-text"
              value={nameInput}
              onChange={this.onChangeNameInput}
            />
            <textarea
              placeholder="Your Comment"
              onChange={this.onChangeCommentInput}
              className="input-text"
              value={commentInput}
            />
            <button type="submit" className="submit-btn">
              Add Comment
            </button>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
            className="comments-img"
          />
        </div>
        <hr className="horizontal-line" />
        <p className="comments-count">
          <span>{commentsList.length} </span>
          Comments
        </p>
        <ul className="comments-list-container">{this.getCommentsList()}</ul>
      </div>
    )
  }
}

export default Comments
