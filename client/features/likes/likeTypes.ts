export interface Like {
  isLike:boolean;
  isReplay?:boolean;
  isPost?:boolean;
  isComment?:boolean;
  postId: number | null;
  commentId?:number | null;
  parentId?:number | null;
}