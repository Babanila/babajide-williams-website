<script>
	const currentYear = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="footer-content">
		<p class="copyright">
			&copy; {currentYear} Babanila. All rights reserved.
		</p>
	</div>
</footer>

<style>
	.site-footer {
		width: 100%;
		padding: 1.5rem 1rem;
		background-color: #f8fafc;
		border-top: 1px solid #e2e8f0;
	}

	.footer-content {
		max-width: 1200px;
		margin: 0 auto;
		text-align: center;
	}

	.copyright {
		margin: 0;
		color: #64748b;
		font-size: 0.875rem;
		line-height: 1.5;
	}

	@media (max-width: 480px) {
		.site-footer {
			padding: 1.25rem 1rem;
		}

		.copyright {
			font-size: 0.8125rem;
		}
	}
</style>
