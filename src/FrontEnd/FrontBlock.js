

const FrontBlock = ({attributes,id}) => {
  return (
    <div id={id} className="my-dynamic-block-frontend">
      <h2>{attributes.age || "Default Title"}</h2>
      <p>{attributes.year || "Default content from view.js"}</p>
    </div>
  )
}

export default FrontBlock;


