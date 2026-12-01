import { memo } from "react"


function Title() {
    console.log("Title rendered")
  return (
    <div>Title</div>
  )
}

export default memo(Title)