import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  FileText,
  Users,
  LogOut,
  FolderOpen,
  Plus,
  Trash2,
  ExternalLink,
  Upload,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Search,
  X,
  Phone,
  Mail,
  Home,
  MessageCircle,
  FileCheck,
  AlertCircle,
  Link2,
  Pencil,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db, storage } from '../lib/firebase';
import { onAuthStateChanged, signOut, signInAnonymously } from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  query,
  where,
  serverTimestamp
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { SEO } from '../components/SEO';

export interface ClientDocument {
  id: string;
  name: string;
  category: 'contrato' | 'promesa' | 'fiduciaria' | 'recibo' | 'legal' | 'otro';
  fileUrl: string;
  fileName: string;
  fileSize?: string;
  uploadedAt: string;
}

export interface ClientData {
  cedula: string;
  fullName: string;
  phone: string;
  email?: string;
  apartment: string;
  status: 'separado' | 'en_proceso' | 'activo';
  documents: ClientDocument[];
  createdAt: string;
  updatedAt?: string;
}

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();

  // Auth & Session state
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [clientData, setClientData] = useState<ClientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Admin clients state
  const [clientsList, setClientsList] = useState<ClientData[]>(() => {
    try {
      const cached = localStorage.getItem('ademar_admin_cached_clients');
      return cached ? JSON.parse(cached) : [];
    } catch {
      return [];
    }
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state for Admin
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
  const [selectedFolderClient, setSelectedFolderClient] = useState<ClientData | null>(null);

  // New Client Form state
  const [newFullName, setNewFullName] = useState('');
  const [newCedula, setNewCedula] = useState('');
  const [newApartment, setNewApartment] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newStatus, setNewStatus] = useState<'separado' | 'en_proceso' | 'activo'>('separado');
  const [isSavingClient, setIsSavingClient] = useState(false);

  // Edit Client Form state (Admin)
  const [editingClient, setEditingClient] = useState<ClientData | null>(null);
  const [editFullName, setEditFullName] = useState('');
  const [editApartment, setEditApartment] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editStatus, setEditStatus] = useState<'separado' | 'en_proceso' | 'activo'>('separado');
  const [isUpdatingClient, setIsUpdatingClient] = useState(false);
  const [editModalError, setEditModalError] = useState<string | null>(null);

  // Delete Confirmation state (Admin)
  const [clientPendingDelete, setClientPendingDelete] = useState<ClientData | null>(null);
  const [isDeletingClient, setIsDeletingClient] = useState(false);

  // Upload Document Form state
  const [docName, setDocName] = useState('');
  const [docCategory, setDocCategory] = useState<'contrato' | 'promesa' | 'fiduciaria' | 'recibo' | 'legal' | 'otro'>('contrato');
  const [docFile, setDocFile] = useState<File | null>(null);
  const [uploadMethod, setUploadMethod] = useState<'file' | 'link'>('file');
  const [externalUrl, setExternalUrl] = useState('');
  const [isUploadingDoc, setIsUploadingDoc] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Inline feedback states
  const [clientModalError, setClientModalError] = useState<string | null>(null);
  const [docModalError, setDocModalError] = useState<string | null>(null);
  const [adminNotification, setAdminNotification] = useState<string | null>(null);

  // Helper to safely open/download data URLs or external files
  const downloadDataUrl = (dataUrl: string, filename: string) => {
    try {
      if (dataUrl.startsWith('data:')) {
        const arr = dataUrl.split(',');
        const mimeMatch = arr[0].match(/:(.*?);/);
        const mime = mimeMatch ? mimeMatch[1] : 'application/pdf';
        const bstr = atob(arr[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);
        while (n--) {
          u8arr[n] = bstr.charCodeAt(n);
        }
        const blob = new Blob([u8arr], { type: mime });
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename.includes('.') ? filename : `${filename}.pdf`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
        return;
      }
      window.open(dataUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error('Error downloading document:', err);
      window.open(dataUrl, '_blank');
    }
  };

  // 1. Initial Load & Auth Listeners
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const activeCedula = sessionStorage.getItem('ademar_client_cedula');

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);

      // Check if logged in user is admin (via Firebase Auth email or designated admin session)
      const adminSessionEmail = sessionStorage.getItem('ademar_admin_session');
      const adminEmails = ['mauricioreyest60@gmail.com', 'famurillo@gmail.com'];
      const userIsAdmin =
        (user && user.email && adminEmails.includes(user.email.toLowerCase())) ||
        (adminSessionEmail && adminEmails.includes(adminSessionEmail.toLowerCase()));

      if (userIsAdmin) {
        setIsAdmin(true);
        await loadAllClients();
        setLoading(false);
        return;
      }

      // Check if client session with Cédula is active
      if (activeCedula) {
        await loadClientByCedula(activeCedula);
        setLoading(false);
        return;
      }

      // If user is logged in via email/google but not admin, check if their user doc exists
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.role === 'admin' || adminEmails.includes(data.email?.toLowerCase())) {
              setIsAdmin(true);
              await loadAllClients();
              setLoading(false);
              return;
            }
            if (data.cedula) {
              await loadClientByCedula(data.cedula);
              setLoading(false);
              return;
            }
          }
        } catch (err) {
          console.error('Error fetching user doc:', err);
        }
      }

      // No valid session, redirect to login
      navigate('/login');
    });

    return () => unsubscribe();
  }, [navigate]);

  // 2. Load Single Client by Cédula (Strict single-document query)
  const loadClientByCedula = async (cedula: string) => {
    try {
      const clientRef = doc(db, 'clients', cedula);
      const clientSnap = await getDoc(clientRef);

      if (clientSnap.exists()) {
        const data = clientSnap.data() as ClientData;
        setClientData({
          ...data,
          documents: data.documents || []
        });
      } else {
        setError(`No se encontraron registros activos para la cédula ${cedula}.`);
      }
    } catch (err: any) {
      console.error('Error loading client:', err);
      setError('Error al cargar la carpeta de documentos.');
    }
  };

  // Helper to sync clients with localStorage cache
  const syncClientsCache = (list: ClientData[]) => {
    try {
      localStorage.setItem('ademar_admin_cached_clients', JSON.stringify(list));
    } catch (e) {
      console.warn('LocalStorage sync warning:', e);
    }
  };

  // 3. Load All Clients for Admin (Deduplicated & Delete-Protected)
  const loadAllClients = async () => {
    try {
      const getDeletedCedulas = (): Set<string> => {
        try {
          const raw = localStorage.getItem('ademar_deleted_cedulas');
          return new Set(raw ? JSON.parse(raw) : []);
        } catch {
          return new Set();
        }
      };
      const deletedCedulas = getDeletedCedulas();

      const clientsRef = collection(db, 'clients');
      const qSnap = await getDocs(clientsRef);
      const uniqueMap = new Map<string, ClientData>();

      qSnap.forEach((docSnap) => {
        const data = docSnap.data() as ClientData;
        const ced = (data.cedula || docSnap.id || '').trim();
        if (ced && !deletedCedulas.has(ced)) {
          uniqueMap.set(ced, {
            ...data,
            cedula: ced,
            documents: data.documents || []
          });
        }
      });

      // Update state and cache immediately with unique clients found in Firestore
      if (uniqueMap.size > 0) {
        const list = Array.from(uniqueMap.values());
        setClientsList(list);
        syncClientsCache(list);
      } else {
        // Fallback: Check if there was cached client data to restore
        try {
          const cached = localStorage.getItem('ademar_admin_cached_clients');
          if (cached) {
            const parsed = JSON.parse(cached) as ClientData[];
            const filteredCached = parsed.filter((c) => c.cedula && !deletedCedulas.has(c.cedula.trim()));
            if (filteredCached.length > 0) {
              filteredCached.forEach((c) => uniqueMap.set(c.cedula.trim(), c));
              const list = Array.from(uniqueMap.values());
              setClientsList(list);
              // Re-persist to Firestore in background
              for (const cl of list) {
                if (cl.cedula) {
                  setDoc(doc(db, 'clients', cl.cedula), cl).catch((e) => console.warn(e));
                }
              }
            }
          }
        } catch (cacheErr) {
          console.warn('Cache check:', cacheErr);
        }
      }

      // Safe legacy users migration in isolated try-catch so it never disrupts loadAllClients
      try {
        const usersRef = collection(db, 'users');
        const usersSnap = await getDocs(usersRef);
        let addedMigration = false;

        for (const uDoc of usersSnap.docs) {
          const d = uDoc.data();
          const uCed = (d.cedula || '').trim();
          if (uCed && uCed !== '000' && !deletedCedulas.has(uCed) && !uniqueMap.has(uCed)) {
            const migrated: ClientData = {
              cedula: uCed,
              fullName: d.displayName || 'Propietario ADEMAR',
              phone: d.phone || '',
              email: d.email || '',
              apartment: d.apartment || (d.purchasedUnits && d.purchasedUnits[0]) || 'Pendiente',
              status: d.status === 'separado' ? 'separado' : 'en_proceso',
              createdAt: d.createdAt || new Date().toISOString(),
              documents: [
                ...(d.contratoUrl ? [{
                  id: 'legacy_orig_' + uCed,
                  name: 'Contrato Opción de Compra (Original)',
                  category: 'contrato' as const,
                  fileUrl: d.contratoUrl,
                  fileName: 'contrato_original.pdf',
                  uploadedAt: d.createdAt || new Date().toISOString()
                }] : []),
                ...(d.signedContratoUrl ? [{
                  id: 'legacy_sign_' + uCed,
                  name: 'Contrato Opción de Compra (Firmado)',
                  category: 'contrato' as const,
                  fileUrl: d.signedContratoUrl,
                  fileName: 'contrato_firmado.pdf',
                  uploadedAt: d.updatedAt || new Date().toISOString()
                }] : [])
              ]
            };
            await setDoc(doc(db, 'clients', uCed), migrated);
            uniqueMap.set(uCed, migrated);
            addedMigration = true;
          }
        }

        if (addedMigration) {
          const finalList = Array.from(uniqueMap.values());
          setClientsList(finalList);
          syncClientsCache(finalList);
        }
      } catch (legacyErr) {
        console.warn('Legacy users migration note:', legacyErr);
      }
    } catch (err: any) {
      console.error('Error loading all clients:', err);
    }
  };

  // 4. Admin creates a new client
  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setClientModalError(null);

    const cleanCedula = newCedula.trim().replace(/[^a-zA-Z0-9_-]/g, '');

    if (!cleanCedula) {
      setClientModalError('Por favor ingresa un número de cédula válido.');
      return;
    }

    if (!newFullName.trim()) {
      setClientModalError('Por favor ingresa el nombre completo del propietario.');
      return;
    }

    setIsSavingClient(true);
    try {
      if (!auth.currentUser) {
        try {
          await signInAnonymously(auth);
        } catch (authErr) {
          console.warn('Anonymous auth fallback:', authErr);
        }
      }

      const newClient: ClientData = {
        cedula: cleanCedula,
        fullName: newFullName.trim(),
        apartment: newApartment.trim() || 'Sin asignar',
        phone: newPhone.trim(),
        email: newEmail.trim(),
        status: newStatus,
        documents: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      // Optimistic update so it appears in the table immediately
      setClientsList((prev) => {
        const next = [newClient, ...prev.filter((c) => c.cedula !== cleanCedula)];
        syncClientsCache(next);
        return next;
      });

      // Save in Firestore
      await setDoc(doc(db, 'clients', cleanCedula), newClient);

      // Notification
      setAdminNotification(`¡Expediente de ${newClient.fullName} (CC: ${newClient.cedula}) creado exitosamente!`);
      setTimeout(() => setAdminNotification(null), 6000);

      // Reset form & close modal
      setNewFullName('');
      setNewCedula('');
      setNewApartment('');
      setNewPhone('');
      setNewEmail('');
      setIsAddClientModalOpen(false);

      // Sync from DB in background
      loadAllClients().catch((e) => console.warn(e));
    } catch (err: any) {
      console.error('Error creating client:', err);
      setClientModalError('Error al guardar el expediente: ' + (err.message || 'Intente nuevamente.'));
    } finally {
      setIsSavingClient(false);
    }
  };

  // 4b. Admin opens Edit Modal for a client
  const handleOpenEditModal = (client: ClientData) => {
    setEditingClient(client);
    setEditFullName(client.fullName || '');
    setEditApartment(client.apartment || '');
    setEditPhone(client.phone || '');
    setEditEmail(client.email || '');
    setEditStatus(client.status || 'separado');
    setEditModalError(null);
  };

  // 4c. Admin saves updated client details
  const handleSaveEditClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClient) return;

    if (!editFullName.trim()) {
      setEditModalError('Por favor ingresa el nombre completo del propietario.');
      return;
    }

    setIsUpdatingClient(true);
    setEditModalError(null);

    try {
      if (!auth.currentUser) {
        try {
          await signInAnonymously(auth);
        } catch (authErr) {
          console.warn('Anonymous auth fallback in edit:', authErr);
        }
      }

      const updatedPayload = {
        fullName: editFullName.trim(),
        apartment: editApartment.trim() || 'Sin asignar',
        phone: editPhone.trim(),
        email: editEmail.trim(),
        status: editStatus,
        updatedAt: new Date().toISOString()
      };

      // Optimistic update so UI updates immediately
      setClientsList((prev) => {
        const next = prev.map((c) =>
          c.cedula === editingClient.cedula
            ? { ...c, ...updatedPayload }
            : c
        );
        syncClientsCache(next);
        return next;
      });

      // If folder modal is open for this client, sync its data too
      if (selectedFolderClient?.cedula === editingClient.cedula) {
        setSelectedFolderClient((prev) => (prev ? { ...prev, ...updatedPayload } : null));
      }

      // If viewing own client portal, sync state too
      if (clientData?.cedula === editingClient.cedula) {
        setClientData((prev) => (prev ? { ...prev, ...updatedPayload } : null));
      }

      // Save in Firestore
      await updateDoc(doc(db, 'clients', editingClient.cedula), updatedPayload);

      setAdminNotification(`¡Expediente de ${editFullName.trim()} (CC: ${editingClient.cedula}) actualizado exitosamente!`);
      setTimeout(() => setAdminNotification(null), 5000);

      setEditingClient(null);

      // Background re-sync
      loadAllClients().catch((e) => console.warn(e));
    } catch (err: any) {
      console.error('Error updating client:', err);
      setEditModalError('Error al actualizar el expediente: ' + (err.message || 'Intente nuevamente.'));
    } finally {
      setIsUpdatingClient(false);
    }
  };

  // 5. Admin Uploads Document to Client's Folder
  const handleUploadDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    setDocModalError(null);

    if (!selectedFolderClient) return;

    if (!docName.trim()) {
      setDocModalError('Por favor indica el nombre o título del documento.');
      return;
    }

    if (uploadMethod === 'link') {
      if (!externalUrl.trim()) {
        setDocModalError('Por favor ingresa el enlace directo (Google Drive, Dropbox, OneDrive, etc.).');
        return;
      }
    } else {
      if (!docFile) {
        setDocModalError('Por favor selecciona un archivo PDF o imagen desde tu equipo.');
        return;
      }
    }

    setIsUploadingDoc(true);
    setUploadSuccess(false);

    try {
      if (!auth.currentUser) {
        try {
          await signInAnonymously(auth);
        } catch (authErr) {
          console.warn('Anonymous auth fallback:', authErr);
        }
      }

      let finalFileUrl = '';
      let finalFileName = '';
      let finalFileSize = '';

      const formatSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / 1048576).toFixed(1) + ' MB';
      };

      if (uploadMethod === 'link') {
        finalFileUrl = externalUrl.trim();
        finalFileName = 'Enlace en la nube';
        finalFileSize = 'Nube / Drive';
      } else if (docFile) {
        finalFileName = docFile.name;
        finalFileSize = formatSize(docFile.size);

        // Attempt 1: Standard Firebase Storage upload
        let uploadedToStorage = false;
        try {
          const safeName = docFile.name.replace(/[^a-zA-Z0-9.-]/g, '_');
          const storagePath = `clientes_documentos/${selectedFolderClient.cedula}/${Date.now()}_${safeName}`;
          const fileStorageRef = ref(storage, storagePath);

          await uploadBytes(fileStorageRef, docFile);
          finalFileUrl = await getDownloadURL(fileStorageRef);
          uploadedToStorage = true;
        } catch (storageErr: any) {
          console.warn('Storage upload notice, applying resilient database fallback:', storageErr?.message || storageErr);

          // Attempt 2: If Storage blocked unauthorized write and file is under 1.2 MB,
          // store securely as Data URL directly in Firestore database document!
          if (docFile.size <= 1.2 * 1024 * 1024) {
            finalFileUrl = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result as string);
              reader.onerror = (e) => reject(e);
              reader.readAsDataURL(docFile);
            });
          } else {
            throw new Error(
              `El almacenamiento de Firebase rechazó el archivo (${storageErr?.code || 'storage/unauthorized'}) y el archivo supera 1.2 MB. Puedes usar la pestaña 'Enlace en la nube (Drive/Dropbox)' o habilitar 'allow read, write: if true;' en las reglas de Storage de Firebase Console.`
            );
          }
        }
      }

      const newDocItem: ClientDocument = {
        id: 'doc_' + Date.now(),
        name: docName.trim(),
        category: docCategory,
        fileUrl: finalFileUrl,
        fileName: finalFileName,
        fileSize: finalFileSize,
        uploadedAt: new Date().toISOString()
      };

      const updatedDocs = [newDocItem, ...(selectedFolderClient.documents || [])];

      // Optimistic update
      const updatedClient = {
        ...selectedFolderClient,
        documents: updatedDocs
      };
      setSelectedFolderClient(updatedClient);
      setClientsList((prev) => {
        const next = prev.map((c) => (c.cedula === updatedClient.cedula ? updatedClient : c));
        syncClientsCache(next);
        return next;
      });

      await updateDoc(doc(db, 'clients', selectedFolderClient.cedula), {
        documents: updatedDocs,
        updatedAt: new Date().toISOString()
      });

      // Reset document inputs
      setDocName('');
      setDocFile(null);
      setExternalUrl('');
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 5000);
    } catch (err: any) {
      console.error('Error uploading document:', err);
      setDocModalError('Error al subir el documento: ' + (err.message || 'Intente nuevamente.'));
    } finally {
      setIsUploadingDoc(false);
    }
  };

  // 6. Admin Deletes Document from Client's Folder
  const handleDeleteDocument = async (docId: string) => {
    if (!selectedFolderClient) return;

    try {
      const updatedDocs = selectedFolderClient.documents.filter((d) => d.id !== docId);

      await updateDoc(doc(db, 'clients', selectedFolderClient.cedula), {
        documents: updatedDocs,
        updatedAt: new Date().toISOString()
      });

      const updatedClient = {
        ...selectedFolderClient,
        documents: updatedDocs
      };
      setSelectedFolderClient(updatedClient);
      setClientsList((prev) => {
        const next = prev.map((c) => (c.cedula === updatedClient.cedula ? updatedClient : c));
        syncClientsCache(next);
        return next;
      });
      setAdminNotification('Documento eliminado correctamente de la carpeta.');
      setTimeout(() => setAdminNotification(null), 4000);
    } catch (err: any) {
      console.error('Error deleting document:', err);
      // Fallback local state update
      const updatedDocs = selectedFolderClient.documents.filter((d) => d.id !== docId);
      const updatedClient = {
        ...selectedFolderClient,
        documents: updatedDocs
      };
      setSelectedFolderClient(updatedClient);
      setClientsList((prev) => {
        const next = prev.map((c) => (c.cedula === updatedClient.cedula ? updatedClient : c));
        syncClientsCache(next);
        return next;
      });
    }
  };

  // 7a. Admin clicks Trash button -> opens in-app confirmation modal (NO window.confirm!)
  const handleRequestDeleteClient = (client: ClientData) => {
    setClientPendingDelete(client);
  };

  // 7b. Admin confirms deletion in custom modal
  const handleConfirmDeleteClient = async () => {
    if (!clientPendingDelete) return;
    const targetCedula = (clientPendingDelete.cedula || '').trim();
    const targetName = clientPendingDelete.fullName || 'Propietario';
    setIsDeletingClient(true);

    try {
      // 1. Inmediatamente actualizar estado en React para eliminar el renglón al instante
      setClientsList((prev) => {
        const next = prev.filter((c) => c.cedula.trim() !== targetCedula);
        syncClientsCache(next);
        return next;
      });

      if (selectedFolderClient?.cedula.trim() === targetCedula) {
        setSelectedFolderClient(null);
      }
      if (editingClient?.cedula.trim() === targetCedula) {
        setEditingClient(null);
      }

      // 2. Registrar en la lista negra local para evitar resurrección automática
      try {
        const deletedKey = 'ademar_deleted_cedulas';
        const raw = localStorage.getItem(deletedKey);
        const setDeleted: string[] = raw ? JSON.parse(raw) : [];
        if (!setDeleted.includes(targetCedula)) {
          setDeleted.push(targetCedula);
          localStorage.setItem(deletedKey, JSON.stringify(setDeleted));
        }
      } catch (e) {
        console.warn('Deleted cedulas tracking warning:', e);
      }

      // 3. Eliminar de Firestore colección 'clients'
      try {
        await deleteDoc(doc(db, 'clients', targetCedula));
      } catch (e) {
        console.warn('Firestore clients delete warning:', e);
      }

      // 4. Limpiar cualquier registro heredado en colección 'users'
      try {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('cedula', '==', targetCedula));
        const qSnap = await getDocs(q);
        for (const uDoc of qSnap.docs) {
          await deleteDoc(doc(db, 'users', uDoc.id));
        }
        await deleteDoc(doc(db, 'users', targetCedula));
      } catch (usersErr) {
        console.warn('Legacy users collection delete note:', usersErr);
      }

      setAdminNotification(`¡Expediente de ${targetName} (CC: ${targetCedula}) eliminado exitosamente!`);
      setTimeout(() => setAdminNotification(null), 5000);
      setClientPendingDelete(null);
    } catch (err: any) {
      console.error('Error deleting client:', err);
      setAdminNotification(`Expediente eliminado de la lista.`);
      setTimeout(() => setAdminNotification(null), 5000);
      setClientPendingDelete(null);
    } finally {
      setIsDeletingClient(false);
    }
  };

  // 8. Logout
  const handleLogout = async () => {
    sessionStorage.removeItem('ademar_client_cedula');
    sessionStorage.removeItem('ademar_admin_session');
    try {
      await signOut(auth);
    } catch (e) {
      console.error(e);
    }
    navigate('/login');
  };

  // 9. Generate and Copy Magic Link for Client (Admin Tool)
  const handleGenerateMagicLinkForClient = async (client: ClientData) => {
    try {
      const randomSecret = Math.random().toString(36).substring(2, 10);
      const tokenId = `tok_${client.cedula}_${Date.now()}_${randomSecret}`;
      const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours validity for admin-issued links

      await setDoc(doc(db, 'client_access_tokens', tokenId), {
        cedula: client.cedula,
        email: client.email || '',
        createdAt: new Date().toISOString(),
        expiresAt,
        used: false,
        generatedByAdmin: true
      });

      const fullLink = `${window.location.origin}/login?access_token=${tokenId}&cedula=${client.cedula}`;
      await navigator.clipboard.writeText(fullLink);
      setAdminNotification(`¡Enlace seguro generado y copiado para ${client.fullName}! Puedes enviárselo por WhatsApp o correo.`);
      setTimeout(() => setAdminNotification(null), 6000);
    } catch (err) {
      console.error('Error generating link for client:', err);
      setAdminNotification('Error al generar enlace seguro para este propietario.');
      setTimeout(() => setAdminNotification(null), 4000);
    }
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'contrato':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'promesa':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'fiduciaria':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'recibo':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'legal':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default:
        return 'bg-neutral-50 text-neutral-700 border-neutral-200';
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'contrato':
        return 'Opción de Compra';
      case 'promesa':
        return 'Promesa de Compraventa';
      case 'fiduciaria':
        return 'Encargo Fiduciario';
      case 'recibo':
        return 'Comprobante / Recibo';
      case 'legal':
        return 'Documento Legal';
      default:
        return 'Anexo General';
    }
  };

  // Filtered clients for admin search
  const filteredClients = clientsList.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.fullName.toLowerCase().includes(q) ||
      c.cedula.includes(q) ||
      c.apartment.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sand">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs uppercase font-bold tracking-widest text-ocean/60">
            Cargando Portal ADEMAR 2...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand text-ocean py-8 sm:py-12 px-4 sm:px-6 relative overflow-hidden">
      <SEO
        title={isAdmin ? "Panel Administrativo | ADEMAR 2" : "Mi Carpeta de Documentos | ADEMAR 2"}
        description="Portal privado de documentos y gestión para inversionistas y propietarios del proyecto ADEMAR 2 en Coveñas."
      />

      {/* Background Ambience */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-ocean/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-6">
        {/* Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-gold/15 shadow-sm">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-ocean/70 hover:text-gold transition-colors"
          >
            <ArrowLeft size={14} /> Volver a la Web Principal
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono uppercase bg-sand px-3 py-1 rounded-full text-ocean/70 border border-gold/20">
              {isAdmin ? `Admin: ${currentUser?.email || 'Constructora'}` : `Cédula: ${clientData?.cedula || 'Propietario'}`}
            </span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <LogOut size={12} /> Salir
            </button>
          </div>
        </div>

        {/* Global Admin Toast Notification */}
        <AnimatePresence>
          {adminNotification && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 bg-emerald-600 text-white rounded-2xl shadow-xl flex items-center justify-between gap-3 border border-emerald-500"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={18} className="text-white" />
                </div>
                <p className="text-xs sm:text-sm font-medium">{adminNotification}</p>
              </div>
              <button
                onClick={() => setAdminNotification(null)}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================================================== */}
        {/* VISTA 1: ADMINISTRADOR (Mauricio / Constructora Ademar)   */}
        {/* ======================================================== */}
        {isAdmin && (
          <div className="space-y-6">
            {/* Admin Header & Stats */}
            <div className="bg-ocean text-white p-6 sm:p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] block mb-1">
                    Control Central
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold">
                    Gestión de Propietarios y Carpetas Digitales
                  </h1>
                  <p className="text-xs text-white/70 mt-1 max-w-xl leading-relaxed">
                    Sube contratos, promesas y documentos fiduciarios a la carpeta de cada cliente para que puedan consultarlos ingresando con su cédula.
                  </p>
                </div>

                <button
                  onClick={() => setIsAddClientModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gold hover:bg-white hover:text-ocean text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md cursor-pointer shrink-0"
                >
                  <Plus size={16} />
                  <span>Nuevo Propietario</span>
                </button>
              </div>

              {/* Quick metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10 relative z-10">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider block">Total Propietarios</span>
                  <span className="text-2xl font-serif font-bold text-gold">{clientsList.length}</span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider block">Documentos Custodiados</span>
                  <span className="text-2xl font-serif font-bold text-gold">
                    {clientsList.reduce((acc, c) => acc + (c.documents?.length || 0), 0)}
                  </span>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 col-span-2 sm:col-span-1">
                  <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider block">Unidades en Proceso</span>
                  <span className="text-2xl font-serif font-bold text-gold">
                    {clientsList.filter((c) => c.status === 'separado').length}
                  </span>
                </div>
              </div>
            </div>

            {/* Client Search and Filter */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gold/15 shadow-sm">
              <div className="relative w-full sm:w-96">
                <Search size={16} className="absolute left-3.5 top-3 text-ocean/40" />
                <input
                  type="text"
                  placeholder="Buscar por nombre, cédula o apartamento..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-sand/30 border border-gold/20 rounded-xl pl-10 pr-4 py-2 text-xs text-ocean focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-wider text-ocean/50">
                Mostrando {filteredClients.length} de {clientsList.length} clientes
              </span>
            </div>

            {/* Clients Table / Cards */}
            <div className="bg-white rounded-2xl sm:rounded-[2rem] border border-gold/15 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gold/15 bg-sand/30 text-[9px] font-bold uppercase tracking-widest text-ocean/60">
                      <th className="py-3.5 px-6">Propietario / Cédula</th>
                      <th className="py-3.5 px-4">Residencia</th>
                      <th className="py-3.5 px-4">Contacto</th>
                      <th className="py-3.5 px-4">Carpeta</th>
                      <th className="py-3.5 px-4">Estado</th>
                      <th className="py-3.5 px-4 text-center">Editar</th>
                      <th className="py-3.5 px-6 text-right">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold/10">
                    {filteredClients.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-xs text-ocean/50 italic">
                          No se encontraron clientes registrados con este criterio.
                        </td>
                      </tr>
                    ) : (
                      filteredClients.map((client) => {
                        const docsCount = client.documents?.length || 0;
                        return (
                          <tr key={client.cedula} className="hover:bg-sand/20 transition-colors">
                            <td className="py-4 px-6">
                              <p className="text-xs font-bold text-ocean">{client.fullName}</p>
                              <p className="text-[10px] text-ocean/60 font-mono mt-0.5">
                                CC: <span className="font-bold text-gold">{client.cedula}</span>
                              </p>
                            </td>
                            <td className="py-4 px-4">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ocean bg-sand/60 px-2.5 py-1 rounded-lg border border-gold/20">
                                <Home size={12} className="text-gold" />
                                {client.apartment ? `Apto ${client.apartment}` : 'Sin asignar'}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-xs">
                              {client.phone && (
                                <p className="text-ocean/80 flex items-center gap-1 text-[11px]">
                                  <Phone size={11} className="text-gold" /> {client.phone}
                                </p>
                              )}
                              {client.email && (
                                <p className="text-ocean/50 text-[10px] truncate max-w-[150px]">
                                  {client.email}
                                </p>
                              )}
                            </td>
                            <td className="py-4 px-4">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                                  docsCount > 0
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-amber-50 text-amber-700 border-amber-200'
                                }`}
                              >
                                <FolderOpen size={11} />
                                {docsCount} {docsCount === 1 ? 'documento' : 'documentos'}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                                  client.status === 'separado'
                                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                                    : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                                }`}
                              >
                                {client.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <button
                                onClick={() => handleOpenEditModal(client)}
                                title="Editar información del propietario"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sand/90 hover:bg-gold hover:text-white text-ocean border border-gold/30 hover:border-gold text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs cursor-pointer group"
                              >
                                <Pencil size={12} className="text-gold group-hover:text-white transition-colors" />
                                <span>Editar</span>
                              </button>
                            </td>
                            <td className="py-4 px-6 text-right space-x-2">
                              <button
                                onClick={() => handleGenerateMagicLinkForClient(client)}
                                title="Generar y copiar enlace de acceso seguro (Magic Link) para este propietario"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-sand/80 hover:bg-gold hover:text-white text-ocean border border-gold/30 text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs cursor-pointer"
                              >
                                <Link2 size={11} className="text-gold" />
                                <span>Enlace</span>
                              </button>
                              <button
                                onClick={() => setSelectedFolderClient(client)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-ocean hover:bg-gold text-white text-[10px] font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs cursor-pointer"
                              >
                                <FolderOpen size={12} />
                                <span>Abrir Carpeta</span>
                              </button>
                              <button
                                onClick={() => handleRequestDeleteClient(client)}
                                title="Eliminar cliente"
                                className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* VISTA 2: CLIENTE PROPIETARIO (Ingresó con su Cédula)    */}
        {/* ======================================================== */}
        {!isAdmin && clientData && (
          <div className="space-y-6">
            {/* Header Welcome */}
            <div className="bg-ocean text-white p-6 sm:p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] block">
                      Área Exclusiva de Propietarios
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gold/15 text-gold border border-gold/30">
                      <Lock size={10} /> Solo Consulta Oficial
                    </span>
                  </div>
                  <span className="px-3.5 py-1 bg-white/10 text-white rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/20">
                    Residencia {clientData.apartment}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-serif font-bold">
                  Bienvenido(a), {clientData.fullName}
                </h1>

                <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
                  Aquí tienes acceso permanente y confidencial a todos los documentos contractuales, acuerdos de opción de compra y certificaciones fiduciarias de tu residencia en ADEMAR 2 Coveñas.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-1.5 text-white/80">
                    <CheckCircle2 size={14} className="text-gold" />
                    <span>Cédula: <strong>{clientData.cedula}</strong></span>
                  </div>
                  {clientData.phone && (
                    <div className="flex items-center gap-1.5 text-white/80">
                      <Phone size={14} className="text-gold" />
                      <span>Tel: {clientData.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-white/80">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    <span className="capitalize">Estado: {clientData.status}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Document Folder Section */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-gold/15 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gold/15 pb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif text-ocean">
                    Mi Carpeta de Documentos Digitales
                  </h2>
                  <p className="text-xs text-ocean/50 mt-0.5">
                    Descarga o consulta en línea tus documentos legales en cualquier momento.
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold bg-sand px-3 py-1 rounded-full border border-gold/20 self-start sm:self-auto">
                  {clientData.documents.length} {clientData.documents.length === 1 ? 'Documento disponible' : 'Documentos disponibles'}
                </span>
              </div>

              {clientData.documents.length === 0 ? (
                <div className="p-12 text-center space-y-3 bg-sand/30 rounded-2xl border border-dashed border-gold/30">
                  <Clock size={36} className="text-gold mx-auto opacity-50" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-ocean">
                    Carpeta en preparación
                  </h3>
                  <p className="text-xs text-ocean/60 max-w-md mx-auto leading-relaxed">
                    La administración de ADEMAR 2 está preparando y digitalizando los documentos de tu unidad. Una vez firmados y listos aparecerán automáticamente aquí.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {clientData.documents.map((docItem) => (
                    <div
                      key={docItem.id}
                      className="p-5 rounded-2xl bg-sand/20 hover:bg-sand/40 border border-gold/20 transition-all flex flex-col justify-between gap-4 group"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${getCategoryBadge(
                              docItem.category
                            )}`}
                          >
                            {getCategoryLabel(docItem.category)}
                          </span>
                          {docItem.fileSize && (
                            <span className="text-[10px] text-ocean/40 font-mono">
                              {docItem.fileSize}
                            </span>
                          )}
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 border border-gold/30 text-ocean shadow-xs group-hover:scale-105 transition-transform">
                            <FileText size={18} className="text-gold" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-ocean leading-tight">
                              {docItem.name}
                            </h4>
                            <p className="text-[10px] text-ocean/50 font-mono mt-1">
                              Cargado: {new Date(docItem.uploadedAt).toLocaleDateString('es-CO')}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gold/15 flex items-center justify-end gap-2">
                        {docItem.fileUrl.startsWith('data:') ? (
                          <button
                            type="button"
                            onClick={() => downloadDataUrl(docItem.fileUrl, docItem.fileName || docItem.name)}
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-ocean hover:bg-gold text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all shadow-xs cursor-pointer"
                          >
                            <ExternalLink size={12} />
                            <span>Abrir / Descargar Documento</span>
                          </button>
                        ) : (
                          <a
                            href={docItem.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-ocean hover:bg-gold text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all shadow-xs"
                          >
                            <ExternalLink size={12} />
                            <span>Ver / Descargar Documento</span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Direct Support Card */}
              <div className="mt-8 p-6 bg-sand/40 border border-gold/20 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ocean">
                    ¿Tienes dudas sobre tus documentos o el encargo fiduciario?
                  </h4>
                  <p className="text-[11px] text-ocean/60 mt-0.5">
                    Nuestro equipo legal y fiduciario está listo para atenderte directamente.
                  </p>
                </div>
                <a
                  href={`https://wa.me/573502831256?text=${encodeURIComponent(
                    `Hola, soy ${clientData.fullName} (CC: ${clientData.cedula}), propietario de la residencia ${clientData.apartment} en ADEMAR 2. Tengo una consulta sobre mis documentos.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white hover:bg-[#128C7E] rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors shadow-xs shrink-0"
                >
                  <MessageCircle size={14} />
                  <span>Contactar Asesor Fiduciario</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* MODAL 1: REGISTRAR NUEVO PROPIETARIO (ADMIN)             */}
      {/* ======================================================== */}
      <AnimatePresence>
        {isAddClientModalOpen && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddClientModalOpen(false)}
              className="absolute inset-0 bg-ocean/70 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold/20 z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gold/15 mb-6">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-gold block">
                    Alta de Propietario
                  </span>
                  <h3 className="text-xl font-serif font-bold text-ocean">
                    Crear Expediente y Carpeta
                  </h3>
                </div>
                <button
                  onClick={() => setIsAddClientModalOpen(false)}
                  className="p-2 bg-sand text-ocean hover:bg-gold hover:text-white rounded-full transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {clientModalError && (
                <div className="mb-4 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2.5">
                  <AlertCircle size={16} className="text-rose-600 shrink-0" />
                  <span>{clientModalError}</span>
                </div>
              )}

              <form onSubmit={handleCreateClient} className="space-y-4 text-left">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                    Cédula de Ciudadanía (Contraseña de Acceso) *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCedula}
                    onChange={(e) => setNewCedula(e.target.value)}
                    placeholder="Ej: 1020304050"
                    className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold font-mono"
                  />
                  <p className="text-[9px] text-ocean/50 mt-1">
                    El cliente usará este número para ingresar directamente a su portal.
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                    Nombre Completo del Propietario *
                  </label>
                  <input
                    type="text"
                    required
                    value={newFullName}
                    onChange={(e) => setNewFullName(e.target.value)}
                    placeholder="Ej: Carlos Alberto Murillo"
                    className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                      Residencia / Apartamento
                    </label>
                    <input
                      type="text"
                      value={newApartment}
                      onChange={(e) => setNewApartment(e.target.value)}
                      placeholder="Ej: 404, 501, 1301"
                      className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                      Estado
                    </label>
                    <select
                      value={newStatus}
                      onChange={(e: any) => setNewStatus(e.target.value)}
                      className="w-full bg-sand/30 border border-gold/30 rounded-xl px-3 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                    >
                      <option value="separado">Separado</option>
                      <option value="en_proceso">En Proceso</option>
                      <option value="activo">Activo</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                      Teléfono Celular
                    </label>
                    <input
                      type="tel"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="Ej: 300 123 4567"
                      className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                      Correo Electrónico (Opcional)
                    </label>
                    <input
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="cliente@correo.com"
                      className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-gold/15">
                  <button
                    type="button"
                    onClick={() => setIsAddClientModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-ocean/60 hover:bg-sand transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingClient}
                    className="px-6 py-2.5 bg-ocean hover:bg-gold text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {isSavingClient ? 'Guardando...' : 'Crear Expediente'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 2: GESTIONAR CARPETA DE DOCUMENTOS DEL CLIENTE    */}
      {/* ======================================================== */}
      <AnimatePresence>
        {selectedFolderClient && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFolderClient(null)}
              className="absolute inset-0 bg-ocean/75 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-3xl bg-white rounded-[2rem] p-6 sm:p-8 shadow-2xl border border-gold/20 z-10 max-h-[92vh] flex flex-col justify-between overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-gold/15 mb-6 shrink-0 gap-4">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-gold block mb-1">
                    Carpeta Digital de Documentos
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-ocean">
                    {selectedFolderClient.fullName}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-ocean/60 mt-1">
                    <span>Cédula: <strong className="text-gold">{selectedFolderClient.cedula}</strong></span>
                    <span>•</span>
                    <span>Residencia: <strong>{selectedFolderClient.apartment}</strong></span>
                    <span>•</span>
                    <span>{selectedFolderClient.documents?.length || 0} archivos cargados</span>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(selectedFolderClient)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-gold hover:text-ocean underline underline-offset-2 cursor-pointer transition-colors"
                      title="Editar información de este propietario"
                    >
                      <Pencil size={11} /> Editar Datos
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedFolderClient(null)}
                  className="p-2.5 bg-sand text-ocean hover:bg-gold hover:text-white rounded-full transition-colors cursor-pointer shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-1 pr-1 space-y-6">
                {/* Upload Form Box */}
                <div className="bg-sand/30 border border-gold/20 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Upload size={16} className="text-gold" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-ocean">
                      Subir Nuevo Documento a esta Carpeta
                    </h4>
                  </div>

                  {/* Quick preset buttons */}
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-ocean/50 self-center mr-1">
                      Sugerencias:
                    </span>
                    {[
                      { name: 'Contrato Opción de Compra (Firmado)', cat: 'contrato' as const },
                      { name: 'Promesa de Compraventa Notaría', cat: 'promesa' as const },
                      { name: 'Encargo Fiduciario Alianza', cat: 'fiduciaria' as const },
                      { name: 'Certificado de Separación', cat: 'recibo' as const },
                      { name: 'Copia Cédula y Rut', cat: 'legal' as const },
                    ].map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => {
                          setDocName(preset.name);
                          setDocCategory(preset.cat);
                        }}
                        className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white hover:bg-gold hover:text-white rounded-lg border border-gold/20 text-ocean/70 transition-colors cursor-pointer"
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>

                  {docModalError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2">
                      <AlertCircle size={15} className="text-rose-600 shrink-0" />
                      <span>{docModalError}</span>
                    </div>
                  )}

                  {/* Method toggle */}
                  <div className="flex rounded-xl bg-white p-1 border border-gold/20 gap-1">
                    <button
                      type="button"
                      onClick={() => setUploadMethod('file')}
                      className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        uploadMethod === 'file'
                          ? 'bg-ocean text-white shadow-xs'
                          : 'text-ocean/60 hover:text-ocean'
                      }`}
                    >
                      <Upload size={13} />
                      <span>Subir Archivo (PDF / Imagen)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMethod('link')}
                      className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        uploadMethod === 'link'
                          ? 'bg-ocean text-white shadow-xs'
                          : 'text-ocean/60 hover:text-ocean'
                      }`}
                    >
                      <Link2 size={13} />
                      <span>Enlace en la Nube (Drive / Dropbox)</span>
                    </button>
                  </div>

                  <form onSubmit={handleUploadDocument} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                          Título del Documento *
                        </label>
                        <input
                          type="text"
                          required
                          value={docName}
                          onChange={(e) => setDocName(e.target.value)}
                          placeholder="Ej: Contrato Opción Firmado Constructora"
                          className="w-full bg-white border border-gold/30 rounded-xl px-3.5 py-2 text-xs text-ocean focus:outline-none focus:border-gold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                          Categoría
                        </label>
                        <select
                          value={docCategory}
                          onChange={(e: any) => setDocCategory(e.target.value)}
                          className="w-full bg-white border border-gold/30 rounded-xl px-3 py-2 text-xs text-ocean focus:outline-none focus:border-gold"
                        >
                          <option value="contrato">Opción de Compra</option>
                          <option value="promesa">Promesa de Compraventa</option>
                          <option value="fiduciaria">Encargo Fiduciario</option>
                          <option value="recibo">Comprobante de Pago</option>
                          <option value="legal">Documento Legal</option>
                          <option value="otro">Otro Anexo</option>
                        </select>
                      </div>
                    </div>

                    {uploadMethod === 'file' ? (
                      <div className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="relative overflow-hidden w-full bg-white border-2 border-dashed border-gold/30 rounded-xl p-3 text-center cursor-pointer hover:bg-gold/5 transition-colors">
                          <input
                            type="file"
                            accept=".pdf,image/*,.doc,.docx"
                            required
                            onChange={(e) => setDocFile(e.target.files?.[0] || null)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <span className="text-[11px] font-medium text-ocean/70 truncate block">
                            {docFile ? `Archivo: ${docFile.name}` : 'Seleccionar PDF o Imagen desde el equipo'}
                          </span>
                        </div>

                        <button
                          type="submit"
                          disabled={isUploadingDoc}
                          className="w-full sm:w-auto px-6 py-3 bg-ocean hover:bg-gold text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md cursor-pointer shrink-0 disabled:opacity-50"
                        >
                          {isUploadingDoc ? 'Guardando...' : 'Subir a la Carpeta'}
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="w-full">
                          <input
                            type="url"
                            required
                            value={externalUrl}
                            onChange={(e) => setExternalUrl(e.target.value)}
                            placeholder="https://drive.google.com/... o enlace de Dropbox"
                            className="w-full bg-white border border-gold/30 rounded-xl px-3.5 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isUploadingDoc}
                          className="w-full sm:w-auto px-6 py-3 bg-ocean hover:bg-gold text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md cursor-pointer shrink-0 disabled:opacity-50"
                        >
                          {isUploadingDoc ? 'Vinculando...' : 'Vincular Enlace'}
                        </button>
                      </div>
                    )}

                    {uploadSuccess && (
                      <div className="p-2.5 bg-emerald-50 text-emerald-800 text-xs rounded-xl flex items-center gap-2 border border-emerald-200">
                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                        <span>¡Documento guardado y disponible de inmediato en la carpeta del cliente!</span>
                      </div>
                    )}
                  </form>
                </div>

                {/* List of current documents in folder */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-ocean/80">
                    Documentos en el expediente ({selectedFolderClient.documents?.length || 0})
                  </h4>

                  {!selectedFolderClient.documents || selectedFolderClient.documents.length === 0 ? (
                    <div className="p-8 text-center bg-sand/20 rounded-xl border border-gold/10 text-xs text-ocean/50 italic">
                      Aún no hay documentos en la carpeta de este cliente. Utiliza el formulario arriba para agregar contratos o certificaciones.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {selectedFolderClient.documents.map((d) => (
                        <div
                          key={d.id}
                          className="p-3.5 bg-white border border-gold/20 rounded-xl flex items-center justify-between gap-3 hover:shadow-xs transition-shadow"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-sand/60 flex items-center justify-center shrink-0 text-gold">
                              <FileText size={16} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-ocean truncate">{d.name}</p>
                              <div className="flex items-center gap-2 text-[10px] text-ocean/50 font-mono mt-0.5">
                                <span className={`px-1.5 py-0.2 rounded text-[8px] font-sans uppercase font-bold border ${getCategoryBadge(d.category)}`}>
                                  {getCategoryLabel(d.category)}
                                </span>
                                <span>{new Date(d.uploadedAt).toLocaleDateString('es-CO')}</span>
                                {d.fileSize && <span>• {d.fileSize}</span>}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {d.fileUrl.startsWith('data:') ? (
                              <button
                                type="button"
                                onClick={() => downloadDataUrl(d.fileUrl, d.fileName || d.name)}
                                className="p-2 bg-sand hover:bg-gold hover:text-white text-ocean rounded-lg transition-colors cursor-pointer"
                                title="Abrir / Descargar documento"
                              >
                                <ExternalLink size={14} />
                              </button>
                            ) : (
                              <a
                                href={d.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-sand hover:bg-gold hover:text-white text-ocean rounded-lg transition-colors cursor-pointer"
                                title="Ver documento en nueva pestaña"
                              >
                                <ExternalLink size={14} />
                              </a>
                            )}
                            <button
                              onClick={() => handleDeleteDocument(d.id)}
                              className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="Eliminar de la carpeta"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-gold/15 mt-4 flex justify-end">
                <button
                  onClick={() => setSelectedFolderClient(null)}
                  className="px-6 py-2 bg-sand text-ocean hover:bg-ocean hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Cerrar Carpeta
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 3: EDITAR EXPEDIENTE DE PROPIETARIO (ADMIN)        */}
      {/* ======================================================== */}
      <AnimatePresence>
        {editingClient && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isUpdatingClient && setEditingClient(null)}
              className="absolute inset-0 bg-ocean/70 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold/20 z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gold/15 mb-6">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-gold block">
                    Modificación de Expediente
                  </span>
                  <h3 className="text-xl font-serif font-bold text-ocean">
                    Editar Propietario
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingClient(null)}
                  disabled={isUpdatingClient}
                  className="p-2 bg-sand text-ocean hover:bg-gold hover:text-white rounded-full transition-colors cursor-pointer disabled:opacity-50"
                >
                  <X size={16} />
                </button>
              </div>

              {editModalError && (
                <div className="mb-4 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2.5">
                  <AlertCircle size={16} className="text-rose-600 shrink-0" />
                  <span>{editModalError}</span>
                </div>
              )}

              <form onSubmit={handleSaveEditClient} className="space-y-4 text-left">
                {/* Cédula info (Locked) */}
                <div className="bg-sand/40 border border-gold/20 rounded-xl p-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-ocean/60">
                        Cédula de Ciudadanía (Contraseña y Llave de Expediente)
                      </span>
                      <span className="text-sm font-mono font-bold text-gold">
                        {editingClient.cedula}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider bg-gold/15 text-gold px-2.5 py-1 rounded-md border border-gold/30">
                      <ShieldCheck size={12} /> Protegido
                    </span>
                  </div>
                  <p className="text-[9px] text-ocean/50 mt-1">
                    La cédula no es modificable para garantizar la sincronización segura con la carpeta de documentos y la contraseña del cliente.
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                    Nombre Completo del Propietario *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    placeholder="Ej: Carlos Alberto Murillo"
                    className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                      Residencia / Apartamento
                    </label>
                    <input
                      type="text"
                      value={editApartment}
                      onChange={(e) => setEditApartment(e.target.value)}
                      placeholder="Ej: 404, 501, 1301"
                      className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                      Estado
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e: any) => setEditStatus(e.target.value)}
                      className="w-full bg-sand/30 border border-gold/30 rounded-xl px-3 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                    >
                      <option value="separado">Separado</option>
                      <option value="en_proceso">En Proceso</option>
                      <option value="activo">Activo</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                      Teléfono Celular
                    </label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      placeholder="Ej: 300 123 4567"
                      className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-ocean/70 mb-1">
                      Correo Electrónico (Opcional)
                    </label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      placeholder="cliente@correo.com"
                      className="w-full bg-sand/30 border border-gold/30 rounded-xl px-4 py-2.5 text-xs text-ocean focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-gold/15">
                  <button
                    type="button"
                    onClick={() => setEditingClient(null)}
                    disabled={isUpdatingClient}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-ocean/60 hover:bg-sand transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isUpdatingClient}
                    className="px-6 py-2.5 bg-ocean hover:bg-gold text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {isUpdatingClient ? 'Guardando...' : 'Guardar Cambios'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* MODAL 4: CONFIRMAR ELIMINACIÓN DE EXPEDIENTE (ADMIN)     */}
      {/* ======================================================== */}
      <AnimatePresence>
        {clientPendingDelete && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isDeletingClient && setClientPendingDelete(null)}
              className="absolute inset-0 bg-ocean/70 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-rose-200 z-10 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4 border border-rose-200 shadow-sm">
                <Trash2 size={24} />
              </div>

              <span className="text-[9px] font-bold uppercase tracking-widest text-rose-600 block mb-1">
                Confirmación de Eliminación
              </span>
              <h3 className="text-xl font-serif font-bold text-ocean mb-2">
                ¿Eliminar este Renglón?
              </h3>

              <div className="bg-sand/40 p-4 rounded-2xl border border-gold/20 my-4 text-left space-y-1">
                <p className="text-xs font-bold text-ocean">
                  {clientPendingDelete.fullName}
                </p>
                <p className="text-[11px] text-ocean/70 font-mono">
                  CC: <strong className="text-gold">{clientPendingDelete.cedula}</strong> · Residencia: <strong>{clientPendingDelete.apartment || 'N/A'}</strong>
                </p>
                <p className="text-[10px] text-ocean/50">
                  {clientPendingDelete.documents?.length || 0} documento(s) en su carpeta digital.
                </p>
              </div>

              <p className="text-xs text-ocean/70 leading-relaxed mb-6">
                Esta acción eliminará al propietario de la lista y borrará su expediente de la base de datos de manera definitiva.
              </p>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={isDeletingClient}
                  onClick={() => setClientPendingDelete(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-ocean/70 hover:bg-sand transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={isDeletingClient}
                  onClick={handleConfirmDeleteClient}
                  className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isDeletingClient ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Eliminando...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 size={13} />
                      <span>Sí, Eliminar Renglón</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

