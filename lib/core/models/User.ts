// Encapsulation
export class User {
  // Encapsulation
  private _id: string
  private _displayName: string
  private _avatarUrl: string | null
  private _university: string | null
  private _major: string | null
  private _bio: string | null
  private _createdAt: Date

  constructor(
    id: string,
    displayName: string,
    avatarUrl: string | null = null,
    university: string | null = null,
    major: string | null = null,
    bio: string | null = null,
    createdAt: Date = new Date(),
  ) {
    this._id = id
    this._displayName = displayName
    this._avatarUrl = avatarUrl
    this._university = university
    this._major = major
    this._bio = bio
    this._createdAt = createdAt
  }

  // Encapsulation
  get id(): string {
    return this._id
  }

  get displayName(): string {
    return this._displayName
  }

  get avatarUrl(): string | null {
    return this._avatarUrl
  }

  get university(): string | null {
    return this._university
  }

  get major(): string | null {
    return this._major
  }

  get bio(): string | null {
    return this._bio
  }

  get createdAt(): Date {
    return this._createdAt
  }

  public getFullProfile(): string {
    const parts = [this._displayName]
    if (this._university) parts.push(`from ${this._university}`)
    if (this._major) parts.push(`studying ${this._major}`)
    return parts.join(" ")
  }

  public hasCompletedProfile(): boolean {
    return !!(this._university && this._major && this._bio)
  }

  // Immutability
  public updateProfile(
    data: Partial<{
      displayName: string
      avatarUrl: string | null
      university: string | null
      major: string | null
      bio: string | null
    }>,
  ): User {
    return new User(
      this._id,
      data.displayName ?? this._displayName,
      data.avatarUrl !== undefined ? data.avatarUrl : this._avatarUrl,
      data.university !== undefined ? data.university : this._university,
      data.major !== undefined ? data.major : this._major,
      data.bio !== undefined ? data.bio : this._bio,
      this._createdAt,
    )
  }

  public toJSON() {
    return {
      id: this._id,
      displayName: this._displayName,
      avatarUrl: this._avatarUrl,
      university: this._university,
      major: this._major,
      bio: this._bio,
      createdAt: this._createdAt.toISOString(),
    }
  }

  public static fromJSON(json: any): User {
    return new User(
      json.id,
      json.displayName,
      json.avatarUrl,
      json.university,
      json.major,
      json.bio,
      new Date(json.createdAt),
    )
  }
}
