import {
  List,
  Show,
  SimpleShowLayout,
  TextField,
  NumberField,
  ArrayField,
  Datagrid,
  ImageField,
  useRecordContext,
} from "react-admin";
import PDFButton from "../PDFButton";

/**
 * 🔸 CustomPDFButton
 * - Lấy `cartId` từ record hiện tại
 * - Lưu vào localStorage để PDFButton dùng
 */
const CustomPDFButton = () => {
  const record = useRecordContext();

  console.log("🧾 record in CustomPDFButton:", record); // 👈 kiểm tra dữ liệu thật

  if (!record) return <span>Loading...</span>;

  // Một số backend trả về `id` thay vì `cartId`
  const cartId = record.cartId ?? record.id;

  if (!cartId) return <span>No cart ID</span>;

  // ✅ Lưu cartId vào localStorage để PDFButton biết cart nào cần in
  localStorage.setItem("cartId", String(cartId));

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        marginBottom: "10px",
      }}
    >
      <PDFButton />
    </div>
  );
};

/**
 * 🧾 CartList
 * - Danh sách các giỏ hàng
 */
export const CartList = () => (
  <List>
    <Datagrid
      rowClick={(id, resource, record) =>
        `/carts/${record.cartId ?? record.id}/show`
      }
    >
      <TextField source="cartId" label="Cart ID" />
      <TextField source="totalPrice" label="Total Price" />
    </Datagrid>
  </List>
);

/**
 * 🧩 CartShow
 * - Hiển thị chi tiết giỏ hàng
 */
export const CartShow = () => {
  const record = useRecordContext();
  console.log("CartShow record:", record); // Check xem products có đúng không

  return (
    <Show title="Cart Details">
      <SimpleShowLayout>
        <CustomPDFButton />

        <TextField source="cartId" label="Cart ID" />
        <NumberField source="totalPrice" label="Total Price" />

        <ArrayField source="products" label="Products">
          <Datagrid bulkActionButtons={false}>
            <TextField source="id" label="Product ID" />
            <TextField source="productName" label="Product Name" />
            <ImageField source="image" label="Image" />
            <TextField source="description" label="Description" />
            <NumberField source="quantity" label="Quantity" />
            <NumberField source="price" label="Price" />
            <NumberField source="discount" label="Discount" />
            <NumberField source="specialPrice" label="Special Price" />
            <TextField source="categoryId" label="Category ID" />
          </Datagrid>
        </ArrayField>
      </SimpleShowLayout>
    </Show>
  );
};
