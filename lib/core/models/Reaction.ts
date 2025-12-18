// Encapsulation
export class Reaction {
  // Encapsulation
  private _id: string
  private _postId: string
  private _userId: string
  private _reactionType: string
  private _createdAt: Date

  constructor(id: string, postId: string, userId: string, reactionType: string, createdAt: Date = new Date()) {
    this._id = id
    this._postId = postId
    this._userId = userId
    this._reactionType = reactionType
    this._createdAt = createdAt
  }

  // Encapsulation
  get id(): string {
    return this._id
  }

  get postId(): string {
    return this._postId
  }

  get userId(): string {
    return this._userId
  }

  get reactionType(): string {
    return this._reactionType
  }

  get createdAt(): Date {
    return this._createdAt
  }

  public toJSON() {
    return {
      id: this._id,
      postId: this._postId,
      userId: this._userId,
      reactionType: this._reactionType,
      createdAt: this._createdAt.toISOString(),
    }
  }

  public static fromJSON(json: any): Reaction {
    return new Reaction(json.id, json.postId, json.userId, json.reactionType, new Date(json.createdAt))
  }
}
