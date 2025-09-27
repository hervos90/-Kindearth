export interface CreateCommentRequest {
  content: string;
  postId: number;
  parentId: number | null;
}

interface User {
  userName: string;
  profilePicture: string;
}

interface Replies {
  id: number;
  content: string;
  userId:number;
  user:User;
  postId: number;
  parentId: number | null;
  createdAt:string;
  _count: {
    like: number;
  };
}

export interface Comment {
  id:number;
  content: string;
  user:User;
  postId: number;
  userId:number
  parentId: number | null;
  replies?:Replies[];
  createdAt:string;
  _count: {
    like: number;
    replies: number;
  };
}


