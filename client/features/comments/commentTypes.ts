export interface CreateCommentRequest {
  content: string;
  postId: number;
  parentId: number | null;
}

interface User {
  id: number;
  userName: string;
  profilePicture: string;
}

interface Replies {
  id: number;
  content: string;
}

export interface Comment {
  id:number;
  content: string;
  user:User;
  postId: number;
  parentId: number | null;
  replies?:Replies[];
  createdAt:string;
}


