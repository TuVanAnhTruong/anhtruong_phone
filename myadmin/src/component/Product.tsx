import {
  List,
  useRecordContext,
  Datagrid,
  TextField,
  NumberField,
  Create,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  ReferenceInput,
  SelectInput,
  EditButton,
  DeleteButton,
  ReferenceField,
} from "react-admin";
import { Link as RouterLink } from "react-router-dom";
import React from "react";

const CustomImageField = ({ source }: { source: string }) => {
  const record = useRecordContext<any>();

  if (!record || !record[source]) {
    return <span>No Image</span>;
  }

  return (
    <RouterLink to={`/products/${record.id}/update-image`}>
      <img
        src={record[source]}
        alt="Product"
        style={{
          width: "100px",
          height: "auto",
          borderRadius: "8px",
          objectFit: "cover",
        }}
      />
    </RouterLink>
  );
};

const postFilters = [
  <TextInput key="search" source="search" label="Search" alwaysOn />,
  <ReferenceInput
    key="category"
    source="categoryId"
    reference="categories"
    label="Category"
  >
    <SelectInput optionText="categoryName" />
  </ReferenceInput>,
];

export const ProductList = () => (
  <List filters={postFilters}>
    <Datagrid rowClick={false}>
      <TextField source="productId" label="Product ID" />
      <TextField source="productName" label="Product Name" />
      <TextField source="category.categoryName" label="Category Name" />

      <CustomImageField source="image" />
      <TextField source="description" label="Description" />
      <NumberField source="quantity" label="Quantity" />
      <NumberField source="price" label="Price" />
      <NumberField source="discount" label="Discount" />
      <NumberField source="specialPrice" label="Special Price" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

export const ProductCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput
        source="productName"
        label="Product Name (must contain at least 3 characters)"
      />
      <TextInput
        source="description"
        label="Description (must contain at least 6 characters)"
      />
      <NumberInput source="quantity" label="Quantity" />
      <NumberInput source="price" label="Price" />
      <NumberInput source="discount" label="Discount" />
      <NumberInput source="specialPrice" label="Special Price" />
      <ReferenceInput
        source="categoryId"
        reference="categories"
        label="Category"
      >
        <SelectInput optionText="categoryName" />
      </ReferenceInput>
    </SimpleForm>
  </Create>
);

export const ProductEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="productId" disabled />
      <ReferenceInput
        source="categoryId"
        reference="categories"
        label="Category"
      >
        <SelectInput optionText="categoryName" />
      </ReferenceInput>
      <TextInput source="productName" />
      <TextInput source="image" disabled />
      <TextInput source="description" />
      <NumberInput source="quantity" />
      <NumberInput source="price" />
      <NumberInput source="discount" />
      <NumberInput source="specialPrice" />
    </SimpleForm>
  </Edit>
);
