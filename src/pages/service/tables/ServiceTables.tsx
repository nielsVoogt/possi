import ScrollableContainer from "../components/ScrollableContainer";
import ServiceTableTile from "./ServiceTableTile";
import type { Table } from "../../../types/table";
import { useServiceStore } from "../store/serviceStore";

const ServiceTables = ({ loading }: { loading: boolean }) => {
  const { tables } = useServiceStore();

  return (
    <ScrollableContainer loading={loading}>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4">
        {tables?.map((table: Table) => (
          <ServiceTableTile key={table.id} table={table} />
        ))}
      </ul>
    </ScrollableContainer>
  );
};

export default ServiceTables;
