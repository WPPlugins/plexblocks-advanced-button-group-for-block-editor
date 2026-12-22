(function ($) {
	'use strict';

	function initModal(config) {
		var $modal = $('#' + config.modalId);
		if (!$modal.length || $modal.data('picpInitialized')) {
			return;
		}
		$modal.data('picpInitialized', true);

		var $submitBtn = $modal.find('.picp-btn-submit');
		var $skipBtn = $modal.find('.picp-btn-skip');
		var deactivationUrl = '';
		var isSubmitting = false;

		function resetModal() {
			isSubmitting = false;
			$modal.find('input[type="radio"]').prop('checked', false);
			$modal.find('.picp-reason-details').val('').hide();
			$skipBtn.prop('disabled', false).text(config.i18n.skipLabel);
			$submitBtn.prop('disabled', true).text(config.i18n.submitLabel);
		}

		function closeModal() {
			if (isSubmitting) {
				return;
			}
			$modal.removeClass('is-open');
			deactivationUrl = '';
			resetModal();
		}

		function proceedWithDeactivation() {
			if (deactivationUrl) {
				window.location.href = deactivationUrl;
			} else {
				isSubmitting = false;
				$modal.removeClass('is-open');
			}
		}

		$(document).on(
			'click',
			'tr[data-plugin="' + config.pluginSlug + '"] span.deactivate a, #deactivate-' + config.textdomain,
			function (e) {
				e.preventDefault();
				deactivationUrl = $(this).attr('href') || '';
				resetModal();
				$modal.addClass('is-open');
			}
		);

		$modal.on('click', '.picp-modal-close', closeModal);
		$modal.on('click', function (e) {
			if (e.target === this) {
				closeModal();
			}
		});
		$(document).on('keydown', function (e) {
			if (e.key === 'Escape' && $modal.hasClass('is-open')) {
				closeModal();
			}
		});

		$modal.find('input[type="radio"]').on('change', function () {
			$submitBtn.prop('disabled', false);
			if ($(this).val() === '5') {
				$modal.find('.picp-reason-details').slideDown(150).focus();
			} else {
				$modal.find('.picp-reason-details').slideUp(150);
			}
		});

		// Skip & Deactivate: immediately deactivate without sending any data.
		$modal.on('click', '.picp-btn-skip', function () {
			if (isSubmitting) {
				return;
			}
			isSubmitting = true;
			$skipBtn.prop('disabled', true).text(config.i18n.deactivatingLabel);
			$submitBtn.prop('disabled', true);
			proceedWithDeactivation();
		});

		// Submit & Deactivate: only send feedback when user explicitly submits a reason.
		$modal.on('click', '.picp-btn-submit', function () {
			if (isSubmitting) {
				return;
			}
			var selectedReason = parseInt($modal.find('input[type="radio"]:checked').val() || '0', 10);
			if (!selectedReason) {
				return;
			}

			isSubmitting = true;
			var details = selectedReason === 5 ? $.trim($modal.find('.picp-reason-details').val() || '') : '';
			var didProceed = false;

			function finishDeactivation() {
				if (didProceed) {
					return;
				}
				didProceed = true;
				clearTimeout(fallbackTimer);
				proceedWithDeactivation();
			}

			var fallbackTimer = setTimeout(finishDeactivation, 1500);

			$submitBtn.prop('disabled', true).text(config.i18n.submittingLabel);
			$skipBtn.prop('disabled', true);

			$.post(config.ajaxUrl, {
				action: config.ajaxAction,
				nonce: config.ajaxNonce,
				reason_id: selectedReason,
				reason_text: details
			}).always(finishDeactivation);
		});
	}

	$(function () {
		var configs = window.picpDeactivationModals || [];
		for (var i = 0; i < configs.length; i++) {
			initModal(configs[i]);
		}
	});
})(jQuery);
