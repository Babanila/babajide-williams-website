<script lang="ts">
	import type { ProfileType, SocialType } from '$lib/data/types';

	export let profile: ProfileType;
	export let socials: SocialType[];

	const currentYear = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="footer-content">
		<div class="footer-spacer" aria-hidden="true"></div>

		<p class="copyright">
			&copy; {currentYear}
			{profile.name}.
			{profile.footerNote}
		</p>

		<div class="social-group">
			<ul class="social-list">
				{#each socials as sc (sc.name)}
					<li>
						<a
							target="_blank"
							rel="noopener noreferrer"
							href={sc.link}
							aria-label={sc.name}
							class="icon-link"
						>
							<img src={sc.icon} alt="" class="icon-svg" />
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		box-sizing: border-box;
		width: 100%;
		padding: 1.25rem 1rem;
		background-color: #f8fafc;
		border-top: 1px solid #e2e8f0;
		overflow-x: hidden;
	}

	.footer-content {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.875rem;
		text-align: center;
	}

	.footer-spacer {
		display: none;
	}

	.copyright {
		margin: 0;
		color: #64748b;
		font-size: 0.8125rem;
		line-height: 1.5;
	}

	.social-group {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
	}

	.social-list {
		margin: 0;
		padding: 0;
		list-style: none;
		display: flex;
		align-items: center;
		gap: 0.625rem;
	}

	.icon-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.25rem;
		border-radius: 4px;
		transition:
			transform 150ms ease,
			opacity 150ms ease;
	}

	.icon-link:hover {
		transform: translateY(-2px);
		opacity: 0.8;
	}

	.icon-svg {
		width: 1.5rem;
		height: 1.5rem;
		display: block;
	}

	@media (min-width: 768px) {
		.site-footer {
			padding: 1.5rem 1.5rem;
		}

		.footer-content {
			display: grid;
			grid-template-columns: 1fr auto 1fr;
			align-items: center;
			gap: 1rem;
		}

		.footer-spacer {
			display: block;
		}

		.copyright {
			font-size: 0.875rem;
			justify-self: center;
		}

		.social-group {
			justify-self: end;
		}
	}
</style>
