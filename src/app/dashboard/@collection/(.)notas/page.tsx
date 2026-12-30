import NotesPage from "../../notas/page";
import { CollectionDialog } from "@/components/dashboard/collection-dialog";

export default function NotesDialog() {
  return <CollectionDialog kind="notes"><NotesPage /></CollectionDialog>;
}
