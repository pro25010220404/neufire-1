export default function DungeonSymbols() {
  return (
    <svg
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="M5 12.5l4.2 4.2L19 7" />
      </symbol>
      <symbol id="i-search" viewBox="0 0 24 24">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="M15.5 15.5L21 21" />
      </symbol>
      <symbol id="i-bell" viewBox="0 0 24 24">
        <path d="M18 10a6 6 0 10-12 0c0 5-2 6.5-2 6.5h16S18 15 18 10zM10 20a2 2 0 004 0" />
      </symbol>
    </svg>
  );
}
