export default function Loading() {
  return (
    <div
      className="flex min-h-[70vh] items-center justify-center bg-[#F5FAFE]"
      role="status"
      aria-label="Loading"
    >
      <span className="size-8 animate-spin rounded-full border-2 border-[#CFE3F4] border-t-[#EE5428]" />
    </div>
  );
}
