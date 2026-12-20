export default function Message({ text }) {
  return text ? <p className="message">{text}</p> : null;
}
