import SocialLinks from "../ui/SocialLinks";

function SocialBar() {
  return (
    <aside className="fixed bottom-0 left-6 hidden xl:block">
      <SocialLinks iconSize={30} className="flex-col gap-4" />
      <div className="mx-auto mt-5 h-24 w-px bg-accent/40" />
    </aside>
  );
}

export default SocialBar;
