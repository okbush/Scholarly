// Encapsulation
export class Post {
  // Encapsulation
  private _id: string
  private _authorId: string
  private _postType: string
  private _tags: string[]
  private _content: string
  private _createdAt: Date
  private _updatedAt: Date

  constructor(
    id: string,
    authorId: string,
    content: string,
    postType = "text",
    tags: string[] = [],
    createdAt: Date = new Date(),
    updatedAt: Date = new Date(),
  ) {
    this._id = id
    this._authorId = authorId
    this._content = content
    this._postType = postType
    this._tags = tags
    this._createdAt = createdAt
    this._updatedAt = updatedAt
  }

  // Encapsulation
  get id(): string {
    return this._id
  }

  get authorId(): string {
    return this._authorId
  }

  get content(): string {
    return this._content
  }

  get postType(): string {
    return this._postType
  }

  get tags(): string[] {
    return [...this._tags]
  }

  get createdAt(): Date {
    return this._createdAt
  }

  get updatedAt(): Date {
    return this._updatedAt
  }

  // Immutability
  public updateContent(newContent: string): Post {
    return new Post(this._id, this._authorId, newContent, this._postType, this._tags, this._createdAt, new Date())
  }

  public addTag(tag: string): Post {
    if (this._tags.includes(tag)) return this
    return new Post(
      this._id,
      this._authorId,
      this._content,
      this._postType,
      [...this._tags, tag],
      this._createdAt,
      new Date(),
    )
  }

  public removeTag(tag: string): Post {
    return new Post(
      this._id,
      this._authorId,
      this._content,
      this._postType,
      this._tags.filter((t) => t !== tag),
      this._createdAt,
      new Date(),
    )
  }

  public getTimeAgo(): string {
    const now = new Date()
    const diffInMs = now.getTime() - this._createdAt.getTime()
    const diffInMinutes = Math.floor(diffInMs / 60000)

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d ago`
  }

  public toJSON() {
    return {
      id: this._id,
      authorId: this._authorId,
      content: this._content,
      postType: this._postType,
      tags: this._tags,
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
    }
  }

  public static fromJSON(json: any): Post {
    return new Post(
      json.id,
      json.authorId,
      json.content,
      json.postType,
      json.tags || [],
      new Date(json.createdAt),
      new Date(json.updatedAt),
    )
  }
}
