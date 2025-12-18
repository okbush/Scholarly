// Encapsulation
export class Comment {
  // Encapsulation
  private _id: string
  private _postId: string
  private _authorId: string
  private _authorName: string
  private _content: string
  private _likes: number
  private _createdAt: Date

  constructor(
    id: string,
    postId: string,
    authorId: string,
    authorName: string,
    content: string,
    likes = 0,
    createdAt: Date = new Date(),
  ) {
    this._id = id
    this._postId = postId
    this._authorId = authorId
    this._authorName = authorName
    this._content = content
    this._likes = likes
    this._createdAt = createdAt
  }

  // Encapsulation
  get id(): string {
    return this._id
  }

  get postId(): string {
    return this._postId
  }

  get authorId(): string {
    return this._authorId
  }

  get authorName(): string {
    return this._authorName
  }

  get content(): string {
    return this._content
  }

  get likes(): number {
    return this._likes
  }

  get createdAt(): Date {
    return this._createdAt
  }

  // Immutability
  public like(): Comment {
    return new Comment(
      this._id,
      this._postId,
      this._authorId,
      this._authorName,
      this._content,
      this._likes + 1,
      this._createdAt,
    )
  }

  public unlike(): Comment {
    return new Comment(
      this._id,
      this._postId,
      this._authorId,
      this._authorName,
      this._content,
      Math.max(0, this._likes - 1),
      this._createdAt,
    )
  }

  public toJSON() {
    return {
      id: this._id,
      postId: this._postId,
      authorId: this._authorId,
      authorName: this._authorName,
      content: this._content,
      likes: this._likes,
      createdAt: this._createdAt.toISOString(),
    }
  }

  public static fromJSON(json: any): Comment {
    return new Comment(
      json.id,
      json.postId,
      json.authorId,
      json.authorName,
      json.content,
      json.likes,
      new Date(json.createdAt),
    )
  }
}
