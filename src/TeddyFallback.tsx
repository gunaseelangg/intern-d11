import React from 'react'

export default function TeddyFallback() {
  return <svg className="teddy-fallback" viewBox="0 0 300 340" role="img" aria-label="A smiling teddy bear wearing a lime scarf">
    <defs>
      <radialGradient id="plush" cx="30%" cy="20%" r="85%"><stop stopColor="#edbb80"/><stop offset=".52" stopColor="#bf7d40"/><stop offset="1" stopColor="#74401f"/></radialGradient>
      <radialGradient id="muzzle" cx="35%" cy="20%" r="90%"><stop stopColor="#f8d7a4"/><stop offset="1" stopColor="#cb8b54"/></radialGradient>
      <linearGradient id="scarf" x2=".8" y2="1"><stop stopColor="#e6ff91"/><stop offset="1" stopColor="#7cab23"/></linearGradient>
    </defs>
    <ellipse cx="150" cy="325" rx="94" ry="10" fill="#15190b" opacity=".4"/>
    <g fill="url(#plush)">
      <ellipse cx="149" cy="219" rx="64" ry="79"/>
      <ellipse cx="79" cy="219" rx="25" ry="53" transform="rotate(25 79 219)"/>
      <ellipse cx="219" cy="181" rx="24" ry="50" transform="rotate(38 219 181)"/>
      <ellipse cx="245" cy="144" rx="23" ry="25"/>
      <ellipse cx="100" cy="286" rx="36" ry="35" transform="rotate(-22 100 286)"/>
      <ellipse cx="198" cy="286" rx="36" ry="35" transform="rotate(22 198 286)"/>
      <circle cx="82" cy="65" r="30"/><circle cx="214" cy="65" r="30"/>
      <ellipse cx="148" cy="111" rx="83" ry="70"/>
    </g>
    <g fill="#a5653b"><circle cx="82" cy="65" r="18"/><circle cx="214" cy="65" r="18"/></g>
    <ellipse cx="149" cy="228" rx="40" ry="53" fill="url(#muzzle)"/>
    <path d="M90 166 Q150 188 209 166 L204 183 Q148 201 95 184Z" fill="url(#scarf)"/>
    <path d="M167 184 Q181 194 178 223 L159 216 154 187Z" fill="url(#scarf)"/>
    <g fill="#2b1c15"><ellipse cx="115" cy="105" rx="7" ry="10"/><ellipse cx="182" cy="105" rx="7" ry="10"/></g>
    <g fill="#fff1d5"><circle cx="113" cy="101" r="2.5"/><circle cx="180" cy="101" r="2.5"/></g>
    <ellipse cx="148" cy="133" rx="31" ry="23" fill="url(#muzzle)"/>
    <path d="M135 125 Q148 117 161 125 Q160 133 148 137 Q137 133 135 125Z" fill="#3b2318"/>
    <path d="M148 136 V141 Q140 149 134 142 M148 141 Q156 149 163 142" fill="none" stroke="#663c26" strokeWidth="2" strokeLinecap="round"/>
    <g fill="url(#muzzle)"><ellipse cx="98" cy="291" rx="22" ry="20"/><ellipse cx="199" cy="291" rx="22" ry="20"/><ellipse cx="245" cy="143" rx="12" ry="13"/></g>
  </svg>
}
