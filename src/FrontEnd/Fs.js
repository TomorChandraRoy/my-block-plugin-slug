
const Fs = ({attributes,id}) => {
  // console.log(attributes?.title);
  // console.log(attributes?.textAlign);

  return (
    <div className="mydiv" id={id}>
      <h2 style={{textAlign:attributes?.textAlign}}>{attributes?.title} </h2>
    </div>
  )
}

export default Fs;
