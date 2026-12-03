import { useMemo, useState, useEffect } from 'react';
import { getPlansurl } from '../../ConfigLoader';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  MRT_EditActionButtons,
  MaterialReactTable,
  useMaterialReactTable,
} from 'material-react-table';

import {
  Box,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  QueryClient,
  QueryClientProvider,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const Example = () => {
  const [inputs , setInputs] = useState({

  datafrom:"",
    datato:"",
});

  const [validationErrors, setValidationErrors] = useState({});
  const [plansurl, setPlansurl] = useState("");

  useEffect(() => {
    getPlansurl().then(setPlansurl).catch((e) => console.error("Error fetching base URL:", e));
  }, []);
const columns = useMemo(() => [
  {
    accessorKey: 'sno',
    header: 'S.No',
   
    size: 80,
    muiTableHeadCellProps: { sx: { width: 110, minWidth: 110, maxWidth: 110 } },
    muiTableBodyCellProps: { sx: { width: 110, minWidth: 110, maxWidth: 110 } },
  },
  {
    accessorKey: 'operator',
    header: 'Operator',
    enableEditing: false, // make editable
    muiTableHeadCellProps: { sx: { width: 135 } },
    muiTableBodyCellProps: { sx: { width: 135 } },
  },
  {
    accessorKey: 'circleId',
    header: 'Circle',
    muiTableHeadCellProps: { sx: { width: 130 } },
    muiTableBodyCellProps: { sx: { width: 130 } },
  },
  {
    accessorKey: 'price',
    header: 'Denomination',
    muiTableHeadCellProps: { sx: { width: 160 } },
    muiTableBodyCellProps: { sx: { width: 160 } },
  },
  {
    accessorKey: 'talkvalue',
    header: 'Talk Value',
    muiTableHeadCellProps: { sx: { width: 130 } },
    muiTableBodyCellProps: { sx: { width: 130 } },
  },
  {
    accessorKey: 'country',
    header: 'Country',
      // enableEditing: false, 
    muiTableHeadCellProps: { sx: { width: 130 } },
    muiTableBodyCellProps: { sx: { width: 130 } },
  },
  {
    accessorKey: 'start_date',
    header: 'Start Date',
    muiTableHeadCellProps: { sx: { width: 130 } },
    muiTableBodyCellProps: { sx: { width: 130 } },
  },
  {
    accessorKey: 'end_date',
    header: 'End Date',
  },
  { accessorKey: 'type', header: 'Type' },
  { accessorKey: 'description', header: 'Description' },
  { accessorKey: 'tab_name', header: 'Tab Name' },
  { accessorKey: 'ctopup_type', header: 'CTopup Type' },
  { accessorKey: 'validity', header: 'Validity' },
  { accessorKey: 'comm', header: 'Commission' },
  { accessorKey: 'abs_comm', header: 'Absolute Commission' },
  { accessorKey: 'tab_order', header: 'Tab Order' },
], []);


  const { mutateAsync: createUser, isPending: isCreatingUser } = useCreateUser();
  const {
    data: fetchedUsers = [],
    isError: isLoadingUsersError,
    isFetching: isFetchingUsers,
    isLoading: isLoadingUsers,
  } = useGetUsers(plansurl);
  const { mutateAsync: updateUser, isPending: isUpdatingUser } = useUpdateUser(plansurl);
  const { mutateAsync: deleteUser, isPending: isDeletingUser } = useDeleteUser(plansurl);

  const handleCreateUser = async ({ values, table }) => {
    setValidationErrors({});
    await createUser(values);
    table.setCreatingRow(null);
  };

  const handleSaveUser = async ({ values, table }) => {
    setValidationErrors({});
    await updateUser(values);
    table.setEditingRow(null);
  };

  const openDeleteConfirmModal = (row) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(row.original.sno);
    }
  };

  const table = useMaterialReactTable({
    columns,
    data: fetchedUsers,
    createDisplayMode: 'modal',
    editDisplayMode: 'modal',
    enableEditing: true,
    getRowId: (row) => row.sno,
    muiToolbarAlertBannerProps: isLoadingUsersError
      ? {
          color: 'error',
          children: 'Error loading data',
        }
      : undefined,
    muiTableContainerProps: {
      sx: {
        minHeight: '500px',
      },
    },
    onCreatingRowCancel: () => setValidationErrors({}),
    onCreatingRowSave: handleCreateUser,
    onEditingRowCancel: () => setValidationErrors({}),
    onEditingRowSave: handleSaveUser,
    renderCreateRowDialogContent: ({ table, row, internalEditComponents }) => (
      <>
        <DialogTitle variant="h3">Create New Plan</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {internalEditComponents}
        </DialogContent>
        <DialogActions>
          <MRT_EditActionButtons variant="text" table={table} row={row} />
        </DialogActions>
      </>
    ),
    renderEditRowDialogContent: ({ table, row, internalEditComponents }) => (
      <>
        <DialogTitle variant="h3">Edit Plan</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {internalEditComponents}
        </DialogContent>
        <DialogActions>
          <MRT_EditActionButtons variant="text" table={table} row={row} />
        </DialogActions>
      </>
    ),
    renderRowActions: ({ row, table }) => (
      <Box sx={{ display: 'flex', gap: '1rem' }}>
        <Tooltip title="Edit">
          <IconButton onClick={() => table.setEditingRow(row)}>
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton color="error" onClick={() => openDeleteConfirmModal(row)}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    state: {
      isLoading: isLoadingUsers,
      isSaving: isCreatingUser || isUpdatingUser || isDeletingUser,
      showAlertBanner: isLoadingUsersError,
      showProgressBars: isFetchingUsers,
    },
  });

  return <MaterialReactTable table={table} />;
};

function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (user) => {
      // replace with your POST API if needed
      return Promise.resolve();
    },
    onMutate: (newUserInfo) => {
      queryClient.setQueryData(['users'], (prevUsers = []) => [
        ...prevUsers,
        {
          ...newUserInfo,
          sno: Math.floor(Math.random() * 10000),
        },
      ]);
    },
  });
}
function useGetUsers(plansurl) {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await fetch(`${plansurl}/ctopup-product-api/getplans`);
      if (!response.ok) throw new Error('Network response was not ok');
      const result = await response.json(); 
      console.log(result.body.data)
      return result.body.data || [];
    },
    refetchOnWindowFocus: false,
  });
}

function useUpdateUser(plansurl) {
  const queryClient = useQueryClient();
  const username = localStorage.getItem('username');
  const username1 = username.replace(/"/g, '');
  return useMutation({
    mutationFn: async (updatedUser) => {
      const response = await fetch(`${plansurl}/ctopup-product-api/updateplan/${updatedUser.sno}?username=${username1}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedUser),
      });

      const result = await response.json();
      console.log('Update API Response:', result);
      if (!response.ok || result.body.status !== 200) {
        throw new Error(result.body?.message || 'Failed to update');
      }
if (result.body.status === 200) {
  toast.success('Plan updated successfully!');
  // alert('Plan updated successfully!');
  return result.body.data || updatedUser;
}

    },

    onSuccess: (updatedUser) => {
      queryClient.setQueryData(['users'], (prevUsers) =>
        prevUsers?.map((user) =>
          user.sno === updatedUser.sno ? updatedUser : user
        )
      );
    },

    onError: (error) => {
      toast.error(error.message || 'Update failed');
    },
  });
}


function useDeleteUser(plansurl) {
  const queryClient = useQueryClient();
    const username = localStorage.getItem('username');
  const username1 = username.replace(/"/g, '');
  return useMutation({
    mutationFn: async (user) => {
      const response = await fetch(`${plansurl}/ctopup-product-api/deleteplan/${user}?username=${username1}`, {
     method: 'DELETE', // Based on your API definition
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user), // Optional: include full user object if required
      });


      const result = await response.json();

if (result.body.status === 200) {
  toast.success('Plan Deleted successfully!');
  // alert('Plan updated successfully!');
  return result.body.data 
}

      if (!response.ok) {throw new Error('Failed to delete');}
      console.log('Deleted User (soft):', result);
      return user;
    },

    // Optimistically update cache
    onSuccess: (deletedUser) => {
      queryClient.setQueryData(['users'], (prevUsers) =>
        prevUsers?.filter((user) => user.sno !== deletedUser.sno)
      );
    },
  });
}



const queryClient = new QueryClient();




const ExampleWithProviders = () => (

  <QueryClientProvider sx={{ overflow: 'auto', maxHeight: '600px' }} client={queryClient}>
    <Example />

       <ToastContainer position="top-right" autoClose={3000} />
  </QueryClientProvider>


);

export default ExampleWithProviders;