export default function TableHeader() {
  return (
    <div className="hidden px-10 mr-6 py-6 lg:flex flex-row justify-between rounded-t-2xl  text-left font-medium text-primary shadow ">
      <p className="">Campaign Title</p>
      <p>Date</p>
      <p>Status</p>
      <p className="minDesktop:pl-14">Campaign fees</p>
    </div>
  );
}
