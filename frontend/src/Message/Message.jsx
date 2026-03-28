import React from 'react'
import {Link} from 'react-router-dom'
function Message() {
  return (
    <Link to="/" class="link"><div class="msg">Successfully User Data Stored</div></Link>
  )
}

export default Message;