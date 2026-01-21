import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Send, 
  Eye,
  Edit,
  Trash2,
  DollarSign,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Printer
} from 'lucide-react';
import { Invoice } from '../types';
import { mockInvoices } from '../data/mockInvoices';
import { mockClients } from '../data/mockClients';
import { mockServices } from '../data/mockServices';
import { Card, Button, Badge, Input, Modal } from '../components/ui';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const Invoices: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  // Filter invoices
  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: invoices.length,
    paid: invoices.filter(i => i.status === 'paid').length,
    pending: invoices.filter(i => i.status === 'sent' || i.status === 'partially-paid').length,
    overdue: invoices.filter(i => i.status === 'overdue').length,
    totalRevenue: invoices.reduce((sum, i) => sum + i.total, 0),
    totalPaid: invoices.reduce((sum, i) => sum + i.amountPaid, 0),
    totalDue: invoices.reduce((sum, i) => sum + i.balanceDue, 0)
  };

  const getStatusConfig = (status: Invoice['status']) => {
    const configs = {
      draft: { variant: 'default' as const, icon: Edit, label: 'Draft' },
      sent: { variant: 'info' as const, icon: Send, label: 'Sent' },
      paid: { variant: 'success' as const, icon: CheckCircle, label: 'Paid' },
      'partially-paid': { variant: 'warning' as const, icon: Clock, label: 'Partially Paid' },
      overdue: { variant: 'error' as const, icon: AlertCircle, label: 'Overdue' },
      cancelled: { variant: 'default' as const, icon: XCircle, label: 'Cancelled' }
    };
    return configs[status];
  };

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setShowViewModal(true);
  };

  const handlePrintInvoice = () => {
    const printContent = printRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '', 'width=800,height=600');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Invoice ${selectedInvoice?.invoiceNumber}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              .invoice-header { text-align: center; margin-bottom: 30px; }
              .invoice-details { margin-bottom: 20px; }
              table { width: 100%; border-collapse: collapse; margin: 20px 0; }
              th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
              th { background-color: #f5f5f5; }
              .totals { text-align: right; margin-top: 20px; }
              .totals div { margin: 5px 0; }
              @media print {
                button { display: none; }
              }
            </style>
          </head>
          <body>
            ${printContent.innerHTML}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    toast.success(`Invoice ${invoice.invoiceNumber} downloaded`);
  };

  const handleSendInvoice = (invoice: Invoice) => {
    setInvoices(prev => prev.map(inv => 
      inv.id === invoice.id ? { ...inv, status: 'sent' } : inv
    ));
    toast.success(`Invoice sent to ${invoice.clientEmail}`);
  };

  const handleMarkAsPaid = (invoice: Invoice) => {
    setInvoices(prev => prev.map(inv => 
      inv.id === invoice.id 
        ? { 
            ...inv, 
            status: 'paid', 
            amountPaid: inv.total, 
            balanceDue: 0,
            paidDate: new Date().toISOString().split('T')[0]
          } 
        : inv
    ));
    toast.success('Invoice marked as paid');
  };

  const handleDeleteInvoice = (id: number) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      setInvoices(prev => prev.filter(inv => inv.id !== id));
      toast.success('Invoice deleted');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-600 mt-1">Manage and track your billing</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)} className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create Invoice</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Invoices</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">${stats.totalRevenue.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Paid</p>
              <p className="text-2xl font-bold text-green-600 mt-1">${stats.totalPaid.toFixed(2)}</p>
              <p className="text-xs text-gray-500">{stats.paid} invoices</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Outstanding</p>
              <p className="text-2xl font-bold text-red-600 mt-1">${stats.totalDue.toFixed(2)}</p>
              <p className="text-xs text-gray-500">{stats.pending + stats.overdue} invoices</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="paid">Paid</option>
              <option value="partially-paid">Partially Paid</option>
              <option value="overdue">Overdue</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <Button variant="outline" className="flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>More Filters</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* Invoices List */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Invoice
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Paid
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Balance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-gray-500">
                    No invoices found
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((invoice) => {
                  const statusConfig = getStatusConfig(invoice.status);
                  const StatusIcon = statusConfig.icon;

                  return (
                    <tr 
                      key={invoice.id} 
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => handleViewInvoice(invoice)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-primary-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {invoice.invoiceNumber}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{invoice.clientName}</div>
                        <div className="text-sm text-gray-500">{invoice.clientEmail}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{invoice.issueDate}</div>
                        <div className="text-xs text-gray-500">Due: {invoice.dueDate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">
                          ${invoice.total.toFixed(2)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-green-600 font-medium">
                          ${invoice.amountPaid.toFixed(2)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-medium ${invoice.balanceDue > 0 ? 'text-red-600' : 'text-gray-500'}`}>
                          ${invoice.balanceDue.toFixed(2)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={statusConfig.variant} className="flex items-center space-x-1 w-fit">
                          <StatusIcon className="w-3 h-3" />
                          <span>{statusConfig.label}</span>
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => handleViewInvoice(invoice)}
                            className="text-blue-600 hover:text-blue-900"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {invoice.status !== 'paid' && (
                            <button
                              onClick={() => handleMarkAsPaid(invoice)}
                              className="text-green-600 hover:text-green-900"
                              title="Mark as Paid"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          {invoice.status === 'draft' && (
                            <button
                              onClick={() => handleSendInvoice(invoice)}
                              className="text-purple-600 hover:text-purple-900"
                              title="Send Invoice"
                            >
                              <Send className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDownloadInvoice(invoice)}
                            className="text-gray-600 hover:text-gray-900"
                            title="Download"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteInvoice(invoice.id)}
                            className="text-red-600 hover:text-red-900"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* View Invoice Modal */}
      <Modal
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        title="Invoice Details"
        size="xl"
      >
        {selectedInvoice && (
          <div className="space-y-6">
            {/* Print-friendly Invoice */}
            <div ref={printRef} className="bg-white p-8 rounded-lg border border-gray-200">
              {/* Invoice Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">INVOICE</h2>
                  <p className="text-gray-600">{selectedInvoice.invoiceNumber}</p>
                </div>
                <div className="text-right">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Glamour Pro Suite</h3>
                  <p className="text-sm text-gray-600">123 Beauty Street</p>
                  <p className="text-sm text-gray-600">New York, NY 10001</p>
                  <p className="text-sm text-gray-600">Phone: (555) 000-0000</p>
                  <p className="text-sm text-gray-600">Email: billing@glamour.com</p>
                </div>
              </div>

              {/* Client & Invoice Info */}
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Bill To:</h4>
                  <p className="text-gray-900 font-medium">{selectedInvoice.clientName}</p>
                  {selectedInvoice.clientAddress && (
                    <p className="text-sm text-gray-600">{selectedInvoice.clientAddress}</p>
                  )}
                  <p className="text-sm text-gray-600">{selectedInvoice.clientEmail}</p>
                  <p className="text-sm text-gray-600">{selectedInvoice.clientPhone}</p>
                </div>
                <div className="text-right">
                  <div className="mb-2">
                    <span className="text-sm text-gray-600">Issue Date: </span>
                    <span className="text-sm font-medium text-gray-900">{selectedInvoice.issueDate}</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-sm text-gray-600">Due Date: </span>
                    <span className="text-sm font-medium text-gray-900">{selectedInvoice.dueDate}</span>
                  </div>
                  {selectedInvoice.paidDate && (
                    <div className="mb-2">
                      <span className="text-sm text-gray-600">Paid Date: </span>
                      <span className="text-sm font-medium text-green-600">{selectedInvoice.paidDate}</span>
                    </div>
                  )}
                  <div className="mt-4">
                    <Badge variant={getStatusConfig(selectedInvoice.status).variant}>
                      {getStatusConfig(selectedInvoice.status).label}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Invoice Items */}
              <table className="w-full mb-8">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Item</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase">Qty</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Price</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Discount</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {selectedInvoice.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-4">
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                        {item.description && (
                          <div className="text-xs text-gray-500">{item.description}</div>
                        )}
                      </td>
                      <td className="px-4 py-4 text-center text-sm text-gray-900">{item.quantity}</td>
                      <td className="px-4 py-4 text-right text-sm text-gray-900">
                        ${item.unitPrice.toFixed(2)}
                      </td>
                      <td className="px-4 py-4 text-right text-sm text-gray-900">
                        {item.discount > 0 ? `-$${item.discount.toFixed(2)}` : '-'}
                      </td>
                      <td className="px-4 py-4 text-right text-sm font-medium text-gray-900">
                        ${item.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Totals */}
              <div className="flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium text-gray-900">${selectedInvoice.subtotal.toFixed(2)}</span>
                  </div>
                  {selectedInvoice.discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Discount:</span>
                      <span className="font-medium text-red-600">-${selectedInvoice.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax ({selectedInvoice.taxRate}%):</span>
                    <span className="font-medium text-gray-900">${selectedInvoice.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t-2 border-gray-300 pt-2">
                    <span className="text-gray-900">Total:</span>
                    <span className="text-gray-900">${selectedInvoice.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Amount Paid:</span>
                    <span className="font-medium text-green-600">${selectedInvoice.amountPaid.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-gray-900">Balance Due:</span>
                    <span className={selectedInvoice.balanceDue > 0 ? 'text-red-600' : 'text-green-600'}>
                      ${selectedInvoice.balanceDue.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Notes and Terms */}
              {(selectedInvoice.notes || selectedInvoice.terms) && (
                <div className="mt-8 space-y-4">
                  {selectedInvoice.notes && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">Notes:</h4>
                      <p className="text-sm text-gray-600">{selectedInvoice.notes}</p>
                    </div>
                  )}
                  {selectedInvoice.terms && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">Terms & Conditions:</h4>
                      <p className="text-xs text-gray-600">{selectedInvoice.terms}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <Button variant="outline" onClick={handlePrintInvoice} className="flex items-center space-x-2">
                <Printer className="w-4 h-4" />
                <span>Print</span>
              </Button>
              <Button variant="outline" onClick={() => handleDownloadInvoice(selectedInvoice)} className="flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </Button>
              {selectedInvoice.status !== 'paid' && (
                <Button onClick={() => handleMarkAsPaid(selectedInvoice)} className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Mark as Paid</span>
                </Button>
              )}
              {selectedInvoice.status === 'draft' && (
                <Button onClick={() => handleSendInvoice(selectedInvoice)} className="flex items-center space-x-2">
                  <Send className="w-4 h-4" />
                  <span>Send Invoice</span>
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Create Invoice Modal - Placeholder */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Invoice"
        size="xl"
      >
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Invoice Creation Form</h3>
          <p className="text-gray-600">This feature will allow you to create new invoices with:</p>
          <ul className="text-left max-w-md mx-auto mt-4 space-y-2 text-sm text-gray-600">
            <li>• Select client and services</li>
            <li>• Add custom line items</li>
            <li>• Apply discounts and taxes</li>
            <li>• Set payment terms</li>
            <li>• Send directly to client</li>
          </ul>
          <Button onClick={() => setShowCreateModal(false)} className="mt-6">
            Coming Soon
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default Invoices;
