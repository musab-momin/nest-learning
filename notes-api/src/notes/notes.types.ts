export interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateNote {
    title: string;
    body?: string
}

export interface UpdateNote {
    title?: string;
    body?: string;
}