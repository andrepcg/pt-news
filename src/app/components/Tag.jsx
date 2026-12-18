export default function Tag({ tag }) {
  return (
    <a href={`/tags/${tag}`}>
      <span >{tag}</span>
    </a>
  )
}
