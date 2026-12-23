/** What people see when a new AI app connects: the same number in the browser and in AI Recall. */
export default function ApprovalPicture() {
  return (
    <div className="approve" role="img" aria-label="A browser page shows the number 47. The AI Recall window shows the same number, with Allow and Don't allow buttons.">
      <div className="approve__win" aria-hidden="true">
        <p className="approve__bar">Your browser</p>
        <p>Remember this number</p>
        <p className="approve__num">47</p>
      </div>
      <div className="approve__link" aria-hidden="true" />
      <div className="approve__win approve__win--app" aria-hidden="true">
        <p className="approve__bar">AI Recall, on your computer</p>
        <p><b>Claude</b> wants to connect</p>
        <p className="approve__num">47</p>
        <p className="approve__btns"><span>Don&apos;t allow</span><span className="approve__yes">Allow</span></p>
      </div>
    </div>
  );
}
