"use client"

import { useState } from "react"
import {
  Search,
  ArrowRight,
  Clock,
  Book,
  Wallet,
  Info,
  Upload,
  Download,
  ArrowDownUp,
  Building2,
  CreditCard,
  Calendar,
  Hash,
  Activity,
  CheckCircle2,
  XCircle,
  Plus,
  Edit2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type TransactionStatus = "pending" | "completed" | "failed"

type Transaction = {
  id: string
  date: string
  reference: string
  sendAmount: number
  receiveAmount: number
  status: TransactionStatus
}

export default function OffRampApp() {
  const [activeTab, setActiveTab] = useState<"transfer" | "transactions">("transfer")
  const [address, setAddress] = useState("")
  const [sendAmount, setSendAmount] = useState("")
  const [bank, setBank] = useState("")
  const [accountNumber, setAccountNumber] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Dummy data
  const exchangeRate = 1650
  const minAmount = 10
  const receiveAmount = sendAmount ? (Number.parseFloat(sendAmount) * exchangeRate).toFixed(2) : "0.00"

  const dummyTransactions: Transaction[] = [
    {
      id: "1",
      date: "2024-01-15",
      reference: "0x7a8f9b2c",
      sendAmount: 100,
      receiveAmount: 165000,
      status: "completed",
    },
    {
      id: "2",
      date: "2024-01-14",
      reference: "0x3d4e5f6a",
      sendAmount: 50,
      receiveAmount: 82500,
      status: "pending",
    },
    {
      id: "3",
      date: "2024-01-13",
      reference: "0x1b2c3d4e",
      sendAmount: 200,
      receiveAmount: 330000,
      status: "failed",
    },
  ]

  const filteredTransactions = dummyTransactions.filter((tx) =>
    tx.reference.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleTransfer = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  const getStatusIcon = (status: TransactionStatus) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-emerald-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
    }
  }

  const getStatusText = (status: TransactionStatus) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg" />
              <span className="font-semibold text-lg">Platform Name</span>
              <Badge variant="secondary" className="ml-2">
                Beta
              </Badge>
            </div>
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <ArrowRight className="h-4 w-4" />
                Transfer
              </button>
              <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Clock className="h-4 w-4" />
                History
              </button>
              <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Book className="h-4 w-4" />
                Docs
                <Badge variant="secondary" className="text-xs">
                  New
                </Badge>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Tab System */}
        <div className="flex gap-1 mb-8 p-1 bg-muted rounded-lg">
          <button
            onClick={() => setActiveTab("transfer")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-md transition-all ${
              activeTab === "transfer"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ArrowRight className="h-4 w-4" />
            Transfer
          </button>
          <button
            onClick={() => setActiveTab("transactions")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-md transition-all ${
              activeTab === "transactions"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Activity className="h-4 w-4" />
            Transactions
          </button>
        </div>

        {/* Transfer Tab */}
        {activeTab === "transfer" && (
          <div className="space-y-6">
            {/* Address Section */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-2 mb-3">
                  <Wallet className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg">Enter transfer address</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                      <Info className="h-3.5 w-3.5" />
                      Provide any of your platform addresses.
                    </p>
                  </div>
                </div>
                <div className="relative mt-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter your address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Send Amount Section */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Upload className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">You'll Send</span>
                </div>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={sendAmount}
                  onChange={(e) => setSendAmount(e.target.value)}
                  className="text-3xl font-semibold h-auto py-4 mb-3"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-full">
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-bold">
                      $
                    </div>
                    <span className="text-sm font-medium">USDC on Base</span>
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                  </div>
                  <span className="text-sm text-muted-foreground">≈ ₦{receiveAmount}</span>
                </div>
              </CardContent>
            </Card>

            {/* Swap Icon */}
            <div className="flex justify-center -my-3 relative z-10">
              <div className="bg-background border border-border rounded-full p-2 hover:bg-muted transition-colors cursor-pointer">
                <ArrowDownUp className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>

            {/* Receive Amount Section */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Download className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">You'll Receive</span>
                </div>
                <Input
                  type="text"
                  value={receiveAmount}
                  readOnly
                  className="text-3xl font-semibold h-auto py-4 mb-3 bg-muted"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-full">
                    <span className="text-lg">🇳🇬</span>
                    <span className="text-sm font-medium">NGN – Nigerian Naira</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-3">
                  <Info className="h-3 w-3" />
                  Minimum amount: ${minAmount} USDC
                </p>
              </CardContent>
            </Card>

            {/* Bank Details Section */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    Bank
                  </label>
                  <Select value={bank} onValueChange={setBank}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your bank" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gtb">GTBank</SelectItem>
                      <SelectItem value="access">Access Bank</SelectItem>
                      <SelectItem value="zenith">Zenith Bank</SelectItem>
                      <SelectItem value="uba">UBA</SelectItem>
                      <SelectItem value="first">First Bank</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-primary" />
                    Account Number
                  </label>
                  <Input
                    type="text"
                    placeholder="Enter account number"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    maxLength={10}
                  />
                </div>
              </CardContent>
            </Card>

            {/* CTA Button */}
            <Button
              className="w-full h-12 text-base font-semibold"
              disabled={!address || !sendAmount || !bank || !accountNumber || isLoading}
              onClick={handleTransfer}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Processing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === "transactions" && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Transfers for</span>
                <div className="flex items-center gap-2 px-3 py-1 bg-muted rounded-lg">
                  <Wallet className="h-4 w-4" />
                  <span className="text-sm font-mono">0x7a8f...9b2c</span>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Edit2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* New Transfer Button */}
            <Button variant="outline" className="w-full bg-transparent">
              <Plus className="h-4 w-4 mr-2" />
              New transfer
            </Button>

            {/* Transactions Table */}
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border">
                      <tr className="text-left">
                        <th className="px-4 py-3 text-sm font-medium text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            Date
                          </div>
                        </th>
                        <th className="px-4 py-3 text-sm font-medium text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Hash className="h-4 w-4" />
                            Reference
                          </div>
                        </th>
                        <th className="px-4 py-3 text-sm font-medium text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Upload className="h-4 w-4" />
                            Send
                          </div>
                        </th>
                        <th className="px-4 py-3 text-sm font-medium text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            Receive
                          </div>
                        </th>
                        <th className="px-4 py-3 text-sm font-medium text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Activity className="h-4 w-4" />
                            Status
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTransactions.length > 0 ? (
                        filteredTransactions.map((tx) => (
                          <tr
                            key={tx.id}
                            className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                          >
                            <td className="px-4 py-3 text-sm">{tx.date}</td>
                            <td className="px-4 py-3 text-sm font-mono">{tx.reference}</td>
                            <td className="px-4 py-3 text-sm font-medium">${tx.sendAmount} USDC</td>
                            <td className="px-4 py-3 text-sm font-medium">₦{tx.receiveAmount.toLocaleString()}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                {getStatusIcon(tx.status)}
                                <span className="text-sm">{getStatusText(tx.status)}</span>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="px-4 py-12 text-center">
                            <div className="flex flex-col items-center gap-3">
                              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                                <Activity className="h-6 w-6 text-muted-foreground" />
                              </div>
                              <p className="text-sm text-muted-foreground">No transfers found yet</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
