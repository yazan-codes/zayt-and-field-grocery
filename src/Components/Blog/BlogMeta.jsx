import { zaytFieldIcons } from "../../data/zaytFieldIcons";

const TagIcon = zaytFieldIcons.saleTag;
const AuthorIcon = zaytFieldIcons.account;
const CommentIcon = zaytFieldIcons.comment;

export default function BlogMeta({ post }) {
  return <div className="blog-meta d-flex flex-wrap align-items-center">
    <span><TagIcon />{post.label}</span>
    <span><AuthorIcon /><span className="blog-meta__by">By</span> {post.author.role}</span>
    <span><CommentIcon />{post.comments.length} Comments</span>
  </div>;
}
