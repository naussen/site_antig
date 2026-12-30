import HighlightsPage from "../../realces/page";
import { CollectionDialog } from "@/components/dashboard/collection-dialog";

export default function HighlightsDialog(props: PageProps<"/dashboard/realces">) {
  return <CollectionDialog kind="highlights"><HighlightsPage searchParams={props.searchParams} /></CollectionDialog>;
}
