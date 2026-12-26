import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { getOfferIcon } from "@/data/offersData";
import { adminApiRequest, fetchOffers, normalizeOffer } from "@/lib/api";

import {
  DEFAULT_OFFER_FORM,
  generateRandomCode,
} from "./offersConstants";
import OffersHeader from "./OffersHeader";
import OffersMetrics from "./OffersMetrics";
import OffersFilterBar from "./OffersFilterBar";
import OffersGrid from "./OffersGrid";
import OfferModal from "./OfferModal";
import DeleteOfferDialog from "./DeleteOfferDialog";

const decorateAdminOffer = (offer) => ({
  ...normalizeOffer(offer),
  icon: getOfferIcon(offer.iconName),
});

export default function AdminOffersContent() {
  const [offersList, setOffersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'active' | 'paused' | 'featured'
  const [typeFilter, setTypeFilter] = useState("all"); // 'all' | 'percent' | 'flat' | 'delivery' | 'bogo'

  // Modal State & Tabs
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOfferId, setEditingOfferId] = useState(null);
  const [formData, setFormData] = useState(DEFAULT_OFFER_FORM);
  const [formError, setFormError] = useState("");
  const [savingOffer, setSavingOffer] = useState(false);
  const [offerModalTab, setOfferModalTab] = useState("tabular"); // 'tabular' | 'general' | 'discount' | 'limits' | 'settings'
  const [calcOrderAmount, setCalcOrderAmount] = useState(500);

  // Delete Confirmation State
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Toast State
  const [toastMessage, setToastMessage] = useState("");
  const [copiedCode, setCopiedCode] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const notifyOffersUpdated = () => {
    window.dispatchEvent(new Event("cravebite_offers_updated"));
  };

  const loadOffers = useCallback(async () => {
    setLoading(true);
    try {
      const items = await fetchOffers();
      setOffersList(items.map(decorateAdminOffer));
    } catch (err) {
      showToast(err.message || "Failed to load offers from database");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOffers();
  }, [loadOffers]);

  const handleCopy = (code) => {
    try {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      showToast(`Copied code "${code}" to clipboard!`);
      setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // ignore
    }
  };

  // KPI Calculations
  const totalOffers = offersList.length;
  const activeOffersCount = offersList.filter((o) => o.status !== "paused").length;
  const pausedOffersCount = offersList.filter((o) => o.status === "paused").length;
  const featuredOffersCount = offersList.filter((o) => o.featured).length;
  const totalUsageLimit = offersList.reduce((acc, o) => acc + (Number(o.usageLimit) || 0), 0);
  const totalUsedCount = offersList.reduce((acc, o) => acc + (Number(o.usedCount) || 0), 0);

  // Toggle Active / Paused in MongoDB
  const toggleOfferStatus = async (id) => {
    try {
      const res = await adminApiRequest(`/offers/${id}/status`, {
        method: "PATCH",
      });
      if (res?.offer) {
        const updatedOffer = decorateAdminOffer(res.offer);
        setOffersList((prev) =>
          prev.map((o) => (o.id === id ? updatedOffer : o))
        );
        notifyOffersUpdated();
        showToast(
          `Offer ${updatedOffer.code} is now ${
            updatedOffer.status === "active" ? "Active (Live)" : "Paused"
          }`
        );
      }
    } catch (err) {
      showToast(err.message || "Failed to update offer status");
    }
  };

  // Toggle Featured on Home in MongoDB
  const toggleFeatured = async (id) => {
    try {
      const res = await adminApiRequest(`/offers/${id}/featured`, {
        method: "PATCH",
      });
      if (res?.offer) {
        const updatedOffer = decorateAdminOffer(res.offer);
        setOffersList((prev) =>
          prev.map((o) => (o.id === id ? updatedOffer : o))
        );
        notifyOffersUpdated();
        showToast(
          `Offer ${updatedOffer.code} ${
            updatedOffer.featured ? "pinned to Homepage" : "unpinned from Homepage"
          }`
        );
      }
    } catch (err) {
      showToast(err.message || "Failed to toggle homepage pin");
    }
  };

  // Open Create Modal
  const handleOpenCreateModal = () => {
    setEditingOfferId(null);
    setFormData(DEFAULT_OFFER_FORM);
    setFormError("");
    setOfferModalTab("tabular");
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const handleOpenEditModal = (offer) => {
    setEditingOfferId(offer.id);
    setFormError("");
    setFormData({
      title: offer.title || "",
      code: offer.code || "",
      tag: offer.tag || "LIMITED TIME",
      discount: offer.discount || "",
      discountType: offer.discountType || "percent",
      discountValue: offer.discountValue !== undefined ? offer.discountValue : 20,
      maxDiscountCap: offer.maxDiscountCap ?? 0,
      minOrder: offer.minOrder !== undefined ? offer.minOrder : 0,
      minimum: offer.minimum || (offer.minOrder > 0 ? `Min. order ₹${offer.minOrder}` : "No minimum"),
      timing: offer.timing || "Limited time",
      usageLimit: offer.usageLimit || 100,
      usedCount: offer.usedCount || 0,
      userLimit: offer.userLimit || "1 per user",
      description: offer.description || "",
      status: offer.status || "active",
      featured: !!offer.featured,
      iconName: offer.iconName || "percent",
    });
    setOfferModalTab("tabular");
    setIsModalOpen(true);
  };

  // Generate Random Code
  const handleGenerateCode = () => {
    const code = generateRandomCode();
    setFormError("");
    setFormData((prev) => ({
      ...prev,
      code,
    }));
  };

  // Handle Form Change with Logical Discount & Cap Synchronization
  const handleFormChange = (field, value) => {
    setFormError("");
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };

      if (field === "discountType") {
        if (value === "delivery") {
          updated.discountValue = 40;
          updated.maxDiscountCap = 0;
          updated.discount = "FREE DELIVERY";
        } else if (value === "bogo") {
          updated.discountValue = 50;
          updated.discount = "BUY 1 GET 1";
        } else if (value === "flat") {
          const flatVal =
            prev.discountType === "flat" && Number(prev.discountValue) >= 1
              ? Number(prev.discountValue)
              : 100;
          updated.discountValue = flatVal;
          updated.maxDiscountCap = 0;
          updated.discount = `₹${flatVal} OFF`;
        } else if (value === "percent") {
          const pctVal =
            prev.discountType === "percent" &&
            Number(prev.discountValue) >= 1 &&
            Number(prev.discountValue) <= 100
              ? Number(prev.discountValue)
              : 20;
          updated.discountValue = pctVal;
          updated.discount = `${pctVal}% OFF`;
        }
      } else if (field === "discountValue") {
        const val = Math.max(0, Number(value) || 0);
        if (prev.discountType === "percent") {
          updated.discount = `${val}% OFF`;
        } else if (prev.discountType === "flat") {
          updated.discount = `₹${val} OFF`;
        } else if (prev.discountType === "delivery") {
          updated.discount = "FREE DELIVERY";
        } else if (prev.discountType === "bogo") {
          updated.discount = "BUY 1 GET 1";
        }
      }

      if (field === "minOrder") {
        const num = Math.max(0, Number(value) || 0);
        updated.minimum = num > 0 ? `Min. order ₹${num}` : "No minimum";
      }

      return updated;
    });
  };

  // Save Offer (Create or Update in MongoDB)
  const handleSaveOffer = async (e) => {
    e.preventDefault();
    if (savingOffer) return;
    setFormError("");

    const trimmedTitle = formData.title.trim();
    const cleanCode = formData.code.trim().toUpperCase();
    const discountType = formData.discountType || "percent";
    const discountValue = Number(formData.discountValue) || 0;
    const minOrder = Math.max(0, Number(formData.minOrder) || 0);
    const maxDiscountCap =
      discountType === "flat" || discountType === "delivery"
        ? 0
        : Math.max(0, Number(formData.maxDiscountCap) || 0);
    const usageLimit = Number(formData.usageLimit) || 0;

    if (!trimmedTitle) {
      setFormError("Please enter an offer title.");
      return;
    }

    if (!/^[A-Z0-9_-]{3,24}$/.test(cleanCode)) {
      setFormError("Coupon code must be 3-24 characters using only letters, numbers, - or _.");
      return;
    }

    if (discountType === "percent" && (discountValue < 1 || discountValue > 100)) {
      setFormError("Percentage discount must be between 1% and 100%.");
      return;
    }

    if (discountType === "flat" && discountValue < 1) {
      setFormError("Flat rupee discount must be at least ₹1.");
      return;
    }

    if (usageLimit < 1) {
      setFormError("Total claims quota must be at least 1.");
      return;
    }

    const payload = {
      tag: (formData.tag || "LIMITED TIME").trim().toUpperCase(),
      title: trimmedTitle,
      description: formData.description?.trim() || "",
      code: cleanCode,
      discountType,
      discountValue: discountType === "delivery" ? 40 : discountType === "bogo" ? 50 : discountValue,
      maxDiscountCap,
      minOrder,
      timing: formData.timing?.trim() || "Limited time",
      usageLimit,
      userLimit: formData.userLimit || "1 per user",
      status: formData.status === "paused" ? "paused" : "active",
      featured: Boolean(formData.featured),
      iconName: formData.iconName || "percent",
    };

    setSavingOffer(true);
    try {
      if (editingOfferId) {
        const res = await adminApiRequest(`/offers/${editingOfferId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        if (res?.offer) {
          const updatedOffer = decorateAdminOffer(res.offer);
          setOffersList((prev) =>
            prev.map((item) => (item.id === editingOfferId ? updatedOffer : item))
          );
          showToast(`Updated offer "${updatedOffer.code}" in database!`);
        }
      } else {
        const res = await adminApiRequest("/offers", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        if (res?.offer) {
          const createdOffer = decorateAdminOffer(res.offer);
          setOffersList((prev) => [createdOffer, ...prev]);
          showToast(`Saved new offer "${createdOffer.code}" to database!`);
        }
      }
      notifyOffersUpdated();
      setIsModalOpen(false);
    } catch (err) {
      setFormError(err.message || "Failed to save offer");
    } finally {
      setSavingOffer(false);
    }
  };

  // Delete Offer in MongoDB
  const handleDeleteOffer = async (id) => {
    const toDelete = offersList.find((o) => o.id === id);
    try {
      await adminApiRequest(`/offers/${id}`, {
        method: "DELETE",
      });
      setOffersList((prev) => prev.filter((o) => o.id !== id));
      notifyOffersUpdated();
      showToast(`Deleted offer "${toDelete?.code || ""}".`);
    } catch (err) {
      showToast(err.message || "Failed to delete offer");
    } finally {
      setDeleteConfirmId(null);
    }
  };

  // Filtered offers list
  const filteredOffers = offersList.filter((item) => {
    const query = searchQuery.toLowerCase().trim();
    if (
      query &&
      !item.title.toLowerCase().includes(query) &&
      !item.code.toLowerCase().includes(query) &&
      !(item.tag && item.tag.toLowerCase().includes(query)) &&
      !(item.description && item.description.toLowerCase().includes(query))
    ) {
      return false;
    }

    if (statusFilter === "active" && item.status === "paused") return false;
    if (statusFilter === "paused" && item.status !== "paused") return false;
    if (statusFilter === "featured" && !item.featured) return false;

    if (typeFilter !== "all" && item.discountType !== typeFilter) return false;

    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-stone-800 bg-slate-950 px-4 py-3 text-xs font-bold text-white shadow-xl"
          >
            <FiCheck className="text-emerald-400" size={16} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP HEADER */}
      <OffersHeader onOpenCreateModal={handleOpenCreateModal} />

      {/* KPI METRICS OVERVIEW */}
      <OffersMetrics
        totalOffers={totalOffers}
        activeOffersCount={activeOffersCount}
        pausedOffersCount={pausedOffersCount}
        featuredOffersCount={featuredOffersCount}
        totalUsageLimit={totalUsageLimit}
        totalUsedCount={totalUsedCount}
      />

      {/* CONTROLS: SEARCH, FILTER TABS & TYPE */}
      <OffersFilterBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        totalOffers={totalOffers}
        activeOffersCount={activeOffersCount}
        pausedOffersCount={pausedOffersCount}
        featuredOffersCount={featuredOffersCount}
      />

      {/* OFFERS GRID / LOADING / EMPTY STATE */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-56 animate-pulse rounded-2xl border border-stone-200 bg-white"
            />
          ))}
        </div>
      ) : (
        <OffersGrid
          filteredOffers={filteredOffers}
          copiedCode={copiedCode}
          onCopy={handleCopy}
          onToggleStatus={toggleOfferStatus}
          onToggleFeatured={toggleFeatured}
          onEdit={handleOpenEditModal}
          onDelete={(id) => setDeleteConfirmId(id)}
          onOpenCreateModal={handleOpenCreateModal}
        />
      )}

      {/* CREATE & EDIT OFFER DIALOG MODAL */}
      <OfferModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        editingOfferId={editingOfferId}
        formData={formData}
        formError={formError}
        savingOffer={savingOffer}
        onFormChange={handleFormChange}
        offerModalTab={offerModalTab}
        setOfferModalTab={setOfferModalTab}
        calcOrderAmount={calcOrderAmount}
        setCalcOrderAmount={setCalcOrderAmount}
        onGenerateCode={handleGenerateCode}
        onSubmit={handleSaveOffer}
      />

      {/* DELETE CONFIRMATION MODAL */}
      <DeleteOfferDialog
        isOpen={deleteConfirmId !== null}
        onOpenChange={(open) => !open && setDeleteConfirmId(null)}
        onCancel={() => setDeleteConfirmId(null)}
        onConfirm={() => handleDeleteOffer(deleteConfirmId)}
      />
    </div>
  );
}
