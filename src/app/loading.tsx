import { Loader } from "@/ui/Loader";

export default function Loading() {
  return (
    <Loader
      style={{
        // keeps the footer below the screen, so it doesn't jump when the page arrives
        minHeight: "100vh",
        alignItems: "flex-start",
        paddingBlock: "6rem",
      }}
    />
  );
}
