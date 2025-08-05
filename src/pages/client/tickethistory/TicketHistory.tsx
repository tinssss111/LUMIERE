import { ProfileLayout } from "../../../layouts/ProfileLayout";
import { TransactionHistoryTab } from "../../../components/client/userprofile/TransactionHistoryTab";
import { mockUser } from "../../../data/mockData";

export default function TicketHistory() {
  return (
    <ProfileLayout user={mockUser}>
      <TransactionHistoryTab />
    </ProfileLayout>
  );
}
