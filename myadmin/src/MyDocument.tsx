import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import logo from "../src/img/logo.png";

interface Product {
  productId: string;
  productName: string;
  description: string;
  price: number;
  quantity: number;
}

interface MyDocumentProps {
  data: {
    cartId: string;
    totalPrice: number;
    products: Product[];
  };
  username: string;
}

const MyDocument = ({ data, username }: MyDocumentProps) => {
  if (!data || !data.products) {
    return (
      <Document>
        <Page size="A4" style={{ padding: 20 }}>
          <Text>Loading or No Data Available.</Text>
        </Page>
      </Document>
    );
  }

  const { totalPrice, products } = data;

  const styles = StyleSheet.create({
    page: { fontSize: 11, padding: 20 },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 20,
    },
    logo: { width: 120, height: "auto" },
    title: { fontSize: 16, textAlign: "center", marginBottom: 10 },
    section: { marginBottom: 10 },
    bold: { fontWeight: "bold" },
    table: {
      display: "table",
      width: "auto",
      borderStyle: "solid",
      borderWidth: 1,
      borderRightWidth: 0,
      borderBottomWidth: 0,
    },
    tableRow: { flexDirection: "row" },
    tableColHeader: {
      borderStyle: "solid",
      borderWidth: 1,
      borderLeftWidth: 0,
      borderTopWidth: 0,
      backgroundColor: "#DEDEDE",
      padding: 4,
      fontWeight: "bold",
    },
    tableCol: {
      borderStyle: "solid",
      borderWidth: 1,
      borderLeftWidth: 0,
      borderTopWidth: 0,
      padding: 4,
    },
  });

  // Width mỗi cột (px)
  const colWidths = [70, 100, 180, 50, 40, 50];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Image style={styles.logo} src={logo} />
          <Text style={styles.title}>Invoice</Text>
        </View>

        {/* Customer info */}
        <View style={styles.section}>
          <Text style={styles.bold}>Email: {username}</Text>
          <Text style={styles.bold}>Total Price: ${totalPrice.toFixed(2)}</Text>
        </View>

        {/* Table */}
        <View style={styles.table}>
          {/* Table Header */}
          <View style={styles.tableRow}>
            {[
              "Product ID",
              "Product Name",
              "Description",
              "Price",
              "Qty",
              "Amount",
            ].map((header, i) => (
              <Text
                key={i}
                style={[styles.tableColHeader, { width: colWidths[i] }]}
              >
                {header}
              </Text>
            ))}
          </View>

          {/* Table Body */}
          {products.map((p, idx) => (
            <View key={idx} style={styles.tableRow}>
              <Text style={[styles.tableCol, { width: colWidths[0] }]}>
                {p.productId}
              </Text>
              <Text style={[styles.tableCol, { width: colWidths[1] }]}>
                {p.productName}
              </Text>
              <Text style={[styles.tableCol, { width: colWidths[2] }]}>
                {p.description}
              </Text>
              <Text style={[styles.tableCol, { width: colWidths[3] }]}>
                {p.price.toFixed(2)}
              </Text>
              <Text style={[styles.tableCol, { width: colWidths[4] }]}>
                {p.quantity}
              </Text>
              <Text style={[styles.tableCol, { width: colWidths[5] }]}>
                {(p.price * p.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default MyDocument;
